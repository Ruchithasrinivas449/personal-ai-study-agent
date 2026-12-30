"""Local API and SQLite persistence for Personal AI Study Agent."""

from __future__ import annotations

import hashlib
import json
import os
import secrets
import sqlite3
import smtplib
import time
import urllib.request
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from email.message import EmailMessage
from urllib.parse import urlparse

DB_PATH = os.environ.get("STUDY_AGENT_DB", os.path.join(os.path.dirname(__file__), "study-agent.db"))
DATABASE_URL = os.environ.get("DATABASE_URL", "")
PORT = int(os.environ.get("STUDY_AGENT_PORT", "8080"))
ITERATIONS = 120_000
MAX_BODY_BYTES = int(os.environ.get("MAX_BODY_BYTES", "1048576"))
ALLOWED_ORIGINS = {
    origin.strip() for origin in os.environ.get("ALLOWED_ORIGINS", "http://localhost:8000").split(",")
    if origin.strip()
}
RATE_LIMIT_WINDOW = int(os.environ.get("RATE_LIMIT_WINDOW", "60"))
RATE_LIMIT_MAX = int(os.environ.get("RATE_LIMIT_MAX", "20"))
AI_COST_PER_CALL = float(os.environ.get("AI_COST_PER_CALL", "0"))
AI_DAILY_QUOTA = int(os.environ.get("AI_DAILY_QUOTA", "50"))
AI_DAILY_COST_LIMIT = float(os.environ.get("AI_DAILY_COST_LIMIT", "1"))
ALERT_ERROR_THRESHOLD = int(os.environ.get("ALERT_ERROR_THRESHOLD", "10"))
ALERT_AI_COST_THRESHOLD = float(os.environ.get("ALERT_AI_COST_THRESHOLD", "1"))
ERROR_REPORT_URL = os.environ.get("ERROR_REPORT_URL", "")
APP_PUBLIC_URL = os.environ.get("APP_PUBLIC_URL", "http://localhost:8000")
RATE_BUCKETS = {}
METRICS = {
    "requests": 0,
    "errors": 0,
    "ai_calls": 0,
    "estimated_ai_cost": 0.0,
    "alerts": [],
    "started_at": int(time.time())
}

try:
    import psycopg
except ImportError:
    psycopg = None


class DatabaseConnection:
    def __init__(self):
        self.is_postgres = bool(DATABASE_URL)
        if self.is_postgres:
            if psycopg is None:
                raise RuntimeError("PostgreSQL requires the psycopg[binary] package.")
            self.connection = psycopg.connect(DATABASE_URL)
            self.connection.row_factory = psycopg.rows.dict_row
        else:
            self.connection = sqlite3.connect(DB_PATH)
            self.connection.row_factory = sqlite3.Row

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, traceback):
        if exc_type is None:
            self.connection.commit()
        else:
            self.connection.rollback()
        self.connection.close()

    def execute(self, sql, params=()):
        sql = sql.replace("?", "%s") if self.is_postgres else sql
        cursor = self.connection.cursor()
        cursor.execute(sql, params)
        return cursor

    def executescript(self, sql):
        if self.is_postgres:
            statements = [statement.strip() for statement in sql.split(";") if statement.strip()]
            cursor = self.connection.cursor()
            for statement in statements:
                cursor.execute(statement)
            return cursor
        return self.connection.executescript(sql)

    def close(self):
        self.connection.commit()
        self.connection.close()


def connect():
    return DatabaseConnection()


def initialize_database():
    with closing(connect()) as db:
        audit_id = "BIGSERIAL PRIMARY KEY" if DATABASE_URL else "INTEGER PRIMARY KEY AUTOINCREMENT"
        db.executescript(
            f"""
            CREATE TABLE IF NOT EXISTS accounts (
                id TEXT PRIMARY KEY,
                username TEXT UNIQUE NOT NULL,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                salt TEXT NOT NULL,
                password_hash TEXT NOT NULL,
                created_at INTEGER NOT NULL,
                email_verified INTEGER NOT NULL DEFAULT 0,
                last_login_ip TEXT,
                verification_token TEXT,
                reset_token TEXT,
                reset_expires INTEGER,
                role TEXT NOT NULL DEFAULT 'member',
                failed_attempts INTEGER NOT NULL DEFAULT 0,
                locked_until INTEGER NOT NULL DEFAULT 0
            );
            CREATE TABLE IF NOT EXISTS sessions (
                token TEXT PRIMARY KEY,
                account_id TEXT NOT NULL,
                expires_at INTEGER NOT NULL,
                FOREIGN KEY(account_id) REFERENCES accounts(id)
            );
            CREATE TABLE IF NOT EXISTS member_data (
                account_id TEXT PRIMARY KEY,
                data TEXT NOT NULL,
                updated_at INTEGER NOT NULL,
                FOREIGN KEY(account_id) REFERENCES accounts(id)
            );
            CREATE TABLE IF NOT EXISTS audit_log (
                id {audit_id},
                account_id TEXT,
                action TEXT NOT NULL,
                created_at INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS verified_pyq (
                id TEXT PRIMARY KEY,
                track_id TEXT NOT NULL,
                module_id TEXT NOT NULL,
                year INTEGER NOT NULL,
                exam TEXT NOT NULL,
                source_url TEXT NOT NULL,
                question TEXT NOT NULL,
                options TEXT NOT NULL,
                answer INTEGER NOT NULL,
                explanation TEXT NOT NULL,
                verified_at INTEGER NOT NULL,
                verified_by TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS ai_usage (
                account_id TEXT NOT NULL,
                usage_date TEXT NOT NULL,
                calls INTEGER NOT NULL DEFAULT 0,
                estimated_cost REAL NOT NULL DEFAULT 0,
                PRIMARY KEY(account_id, usage_date)
            );
            CREATE TABLE IF NOT EXISTS project_reviews (
                id TEXT PRIMARY KEY,
                account_id TEXT NOT NULL,
                track_id TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'pending',
                score INTEGER,
                feedback TEXT,
                requested_at INTEGER NOT NULL,
                reviewed_at INTEGER,
                reviewer_id TEXT
            );
            CREATE TABLE IF NOT EXISTS schema_migrations (
                version TEXT PRIMARY KEY,
                applied_at INTEGER NOT NULL
            );
            CREATE INDEX IF NOT EXISTS idx_sessions_account ON sessions(account_id);
            CREATE INDEX IF NOT EXISTS idx_member_data_updated ON member_data(updated_at);
            CREATE INDEX IF NOT EXISTS idx_pyq_track ON verified_pyq(track_id, year);
            CREATE INDEX IF NOT EXISTS idx_project_reviews_account ON project_reviews(account_id, status);
            """
        )
        if DATABASE_URL:
            existing = {
                row["column_name"]
                for row in db.execute(
                    "SELECT column_name FROM information_schema.columns WHERE table_name='accounts'"
                ).fetchall()
            }
        else:
            existing = {
                row["name"]
                for row in db.execute("PRAGMA table_info(accounts)").fetchall()
            }
        migrations = {
            "email_verified": "INTEGER NOT NULL DEFAULT 0",
            "last_login_ip": "TEXT",
            "verification_token": "TEXT",
            "reset_token": "TEXT",
            "reset_expires": "INTEGER",
            "role": "TEXT NOT NULL DEFAULT 'member'",
            "failed_attempts": "INTEGER NOT NULL DEFAULT 0",
            "locked_until": "INTEGER NOT NULL DEFAULT 0"
        }
        for column, definition in migrations.items():
            if column not in existing:
                db.execute(f"ALTER TABLE accounts ADD COLUMN {column} {definition}")


def hash_password(password: str, salt: str) -> str:
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), ITERATIONS).hex()


def rate_limited(handler, bucket):
    key = f"{bucket}:{handler.client_address[0]}"
    now = int(time.time())
    entries = [timestamp for timestamp in RATE_BUCKETS.get(key, []) if now - timestamp < RATE_LIMIT_WINDOW]
    if len(entries) >= RATE_LIMIT_MAX:
        return True
    entries.append(now)
    RATE_BUCKETS[key] = entries
    return False


def send_email(to, subject, body, html=None):
    host = os.environ.get("SMTP_HOST")
    if not host:
        return False
    message = EmailMessage()
    message["From"] = os.environ.get("SMTP_FROM", "no-reply@study-agent.local")
    message["To"] = to
    message["Subject"] = subject
    message.set_content(body)
    if html:
        message.add_alternative(html, subtype="html")
    try:
        with smtplib.SMTP(
            host,
            int(os.environ.get("SMTP_PORT", "587")),
            timeout=15
        ) as smtp:
            if os.environ.get("SMTP_TLS", "1") == "1":
                smtp.starttls()
            username = os.environ.get("SMTP_USERNAME")
            password = os.environ.get("SMTP_PASSWORD")
            if username:
                smtp.login(username, password or "")
            smtp.send_message(message)
        return True
    except Exception as error:
        print(json.dumps({"level": "error", "action": "email", "error": str(error)}))
        return False


def email_template(title, message, action_url, action_label):
    return f"""
    <html><body style="font-family:Arial,sans-serif;color:#18202f">
      <h2>{title}</h2>
      <p>{message}</p>
      <p><a href="{action_url}" style="display:inline-block;padding:12px 18px;background:#5b4bdb;color:white;text-decoration:none;border-radius:8px">{action_label}</a></p>
      <p>If the button does not work, open this link:<br><a href="{action_url}">{action_url}</a></p>
    </body></html>
    """


def structured_log(handler, status, action):
    print(json.dumps({
        "timestamp": int(time.time()),
        "method": handler.command,
        "path": urlparse(handler.path).path,
        "status": status,
        "action": action,
        "client": handler.client_address[0]
    }))


def report_error(error_type, detail):
    alert = {
        "timestamp": int(time.time()),
        "type": error_type,
        "detail": detail
    }
    METRICS["alerts"].append(alert)
    METRICS["alerts"] = METRICS["alerts"][-50:]
    print(json.dumps({"level": "alert", **alert}))
    if ERROR_REPORT_URL:
        try:
            request = urllib.request.Request(
                ERROR_REPORT_URL,
                data=json.dumps(alert).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST"
            )
            urllib.request.urlopen(request, timeout=5).read()
        except Exception:
            pass


def check_alert_thresholds():
    if METRICS["errors"] >= ALERT_ERROR_THRESHOLD:
        report_error("error_threshold", f"{METRICS['errors']} errors recorded")
    if METRICS["estimated_ai_cost"] >= ALERT_AI_COST_THRESHOLD:
        report_error("ai_cost_threshold", f"AI cost estimate reached {METRICS['estimated_ai_cost']}")


def json_response(handler, status, payload, cookie=None):
    if status >= 400:
        METRICS["errors"] += 1
    if status >= 500:
        report_error("server_error", payload.get("error", "Unexpected server error"))
    body = json.dumps(payload).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json")
    handler.send_header("Content-Length", str(len(body)))
    origin = handler.headers.get("Origin", "")
    if origin in ALLOWED_ORIGINS:
        handler.send_header("Access-Control-Allow-Origin", origin)
        handler.send_header("Vary", "Origin")
    handler.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-CSRF-Token")
    handler.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
    handler.send_header("Access-Control-Allow-Credentials", "true")
    if cookie:
        if isinstance(cookie, list):
            for item in cookie:
                handler.send_header("Set-Cookie", item)
        else:
            handler.send_header("Set-Cookie", cookie)
    handler.send_header("X-Content-Type-Options", "nosniff")
    handler.send_header("X-Frame-Options", "DENY")
    handler.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
    handler.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
    handler.send_header(
        "Content-Security-Policy",
        "default-src 'self'; connect-src 'self' http://127.0.0.1:8080; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; frame-ancestors 'none'"
    )
    handler.end_headers()
    handler.wfile.write(body)
    structured_log(handler, status, "api_response")
    check_alert_thresholds()


def read_json(handler):
    length = int(handler.headers.get("Content-Length", "0"))
    if not length:
        return {}
    if length > MAX_BODY_BYTES:
        return None
    try:
        return json.loads(handler.rfile.read(length).decode("utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError):
        return None


def account_from_token(handler):
    authorization = handler.headers.get("Authorization", "")
    token = authorization.removeprefix("Bearer ").strip()
    cookie_header = handler.headers.get("Cookie", "")
    if not token and cookie_header:
        cookie_values = dict(
            part.strip().split("=", 1)
            for part in cookie_header.split(";")
            if "=" in part
        )
        token = cookie_values.get("study_agent_session", "")
    if not token:
        return None
    with connect() as db:
        row = db.execute(
            "SELECT account_id FROM sessions WHERE token=? AND expires_at>?",
            (token, int(time.time())),
        ).fetchone()
    return row["account_id"] if row else None


def csrf_token_from_cookie(handler):
    cookie_header = handler.headers.get("Cookie", "")
    cookie_values = dict(
        part.strip().split("=", 1)
        for part in cookie_header.split(";")
        if "=" in part
    )
    return cookie_values.get("study_agent_csrf", "")


def csrf_valid(handler):
    header_token = handler.headers.get("X-CSRF-Token", "")
    cookie_header = handler.headers.get("Cookie", "")
    cookie_values = dict(
        part.strip().split("=", 1)
        for part in cookie_header.split(";")
        if "=" in part
    )
    return bool(header_token and header_token == cookie_values.get("study_agent_csrf", ""))


def account_role(account_id):
    with connect() as db:
        row = db.execute("SELECT role FROM accounts WHERE id=?", (account_id,)).fetchone()
    return row["role"] if row else "member"


def account_email(account_id):
    with connect() as db:
        row = db.execute("SELECT email FROM accounts WHERE id=?", (account_id,)).fetchone()
    return row["email"] if row else ""


def account_email_for_identifier(identifier):
    with connect() as db:
        row = db.execute(
            "SELECT email FROM accounts WHERE username=? OR email=?",
            (identifier, identifier),
        ).fetchone()
    return row["email"] if row else ""


def account_id_for_identifier(identifier):
    with connect() as db:
        row = db.execute(
            "SELECT id FROM accounts WHERE username=? OR email=?",
            (identifier, identifier),
        ).fetchone()
    return row["id"] if row else ""


def ai_quota_available(account_id):
    usage_date = time.strftime("%Y-%m-%d", time.gmtime())
    with connect() as db:
        row = db.execute(
            "SELECT calls,estimated_cost FROM ai_usage WHERE account_id=? AND usage_date=?",
            (account_id, usage_date),
        ).fetchone()
    calls = row["calls"] if row else 0
    cost = row["estimated_cost"] if row else 0
    return calls < AI_DAILY_QUOTA and cost + AI_COST_PER_CALL <= AI_DAILY_COST_LIMIT


def record_ai_usage(account_id):
    usage_date = time.strftime("%Y-%m-%d", time.gmtime())
    with connect() as db:
        db.execute(
            "INSERT INTO ai_usage(account_id,usage_date,calls,estimated_cost) VALUES (?, ?, 1, ?) "
            "ON CONFLICT(account_id,usage_date) DO UPDATE SET "
            "calls=ai_usage.calls+1, estimated_cost=ai_usage.estimated_cost+excluded.estimated_cost",
            (account_id, usage_date, AI_COST_PER_CALL),
        )


def local_mentor_response(prompt, mode, context):
    text = prompt.lower()
    if "overfit" in text:
        answer = "Overfitting occurs when a model learns training noise instead of stable patterns. Compare training and validation performance, then use regularization, simpler models, or more varied data."
    elif "attention" in text:
        answer = "Attention computes relevance weights between queries, keys, and values so the model focuses on useful context."
    elif "experiment" in text or "baseline" in text:
        answer = "Define a hypothesis, fair baseline, metric, data split, random seeds, and limitations before running the experiment."
    else:
        answer = f"For {context}, explain the core idea in one sentence, connect it to a realistic example, then identify one mistake to review."
    if mode == "hint":
        return f"Hint: {answer.split('.')[0]}."
    if mode == "practice":
        return f"Practice prompt: {answer} Create one question you can answer without notes."
    if mode == "check":
        return f"Verification checklist: {answer} Check this against a reviewed source and state uncertainty."
    return answer


def provider_mentor_response(prompt, mode, context):
    provider_url = os.environ.get("AI_PROVIDER_URL")
    api_key = os.environ.get("AI_API_KEY")
    model = os.environ.get("AI_MODEL", "provider-model")
    if not provider_url or not api_key:
        return None
    request_body = json.dumps({
        "model": model,
        "messages": [
            {"role": "system", "content": "Teach progressively. State uncertainty. Never invent sources or claim code ran."},
            {"role": "user", "content": f"Mode: {mode}. Context: {context}. Question: {prompt}"}
        ],
        "temperature": 0.2
    }).encode("utf-8")
    request = urllib.request.Request(
        provider_url,
        data=request_body,
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key}"},
        method="POST"
    )
    with urllib.request.urlopen(request, timeout=15) as response:
        payload = json.loads(response.read().decode("utf-8"))
    return payload.get("choices", [{}])[0].get("message", {}).get("content")


class Handler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        return

    def do_OPTIONS(self):
        METRICS["requests"] += 1
        json_response(self, 204, {})

    def do_GET(self):
        METRICS["requests"] += 1
        path = urlparse(self.path).path
        if path == "/api/health":
            return json_response(self, 200, {
                "status": "ok",
                "database": "postgresql" if DATABASE_URL else "sqlite",
                "uptimeSeconds": int(time.time()) - METRICS["started_at"]
            })
        if path == "/api/csrf":
            token = csrf_token_from_cookie(self)
            if not token:
                return json_response(self, 401, {"error": "No CSRF session"})
            return json_response(self, 200, {"csrfToken": token})
        if path == "/api/metrics":
            account_id = account_from_token(self)
            if not account_id or account_role(account_id) != "admin":
                return json_response(self, 403, {"error": "Admin access required"})
            return json_response(self, 200, METRICS)
        if path == "/api/alerts":
            account_id = account_from_token(self)
            if not account_id or account_role(account_id) != "admin":
                return json_response(self, 403, {"error": "Admin access required"})
            return json_response(self, 200, {"alerts": METRICS["alerts"]})
        if path == "/api/verified-pyqs":
            track_id = urlparse(self.path).query
            track_id = dict(part.split("=", 1) for part in track_id.split("&") if "=" in part).get("track_id", "")
            with connect() as db:
                rows = db.execute(
                    "SELECT * FROM verified_pyq WHERE track_id=? ORDER BY year DESC",
                    (track_id,),
                ).fetchall()
            return json_response(self, 200, {
                "questions": [
                    {
                        **dict(row),
                        "options": json.loads(row["options"])
                    } for row in rows
                ]
            })
        if path == "/api/data":
            account_id = account_from_token(self)
            if not account_id:
                return json_response(self, 401, {"error": "Authentication required"})
            with connect() as db:
                row = db.execute(
                    "SELECT data FROM member_data WHERE account_id=?", (account_id,)
                ).fetchone()
            return json_response(self, 200, {"data": json.loads(row["data"]) if row else {}})
        if path == "/api/project-review":
            account_id = account_from_token(self)
            if not account_id:
                return json_response(self, 401, {"error": "Authentication required"})
            with connect() as db:
                rows = db.execute(
                    "SELECT * FROM project_reviews WHERE account_id=? ORDER BY requested_at DESC",
                    (account_id,),
                ).fetchall()
            return json_response(self, 200, {"reviews": [dict(row) for row in rows]})
        if path == "/api/roadmap-reviews":
            with connect() as db:
                db.execute(
                    "CREATE TABLE IF NOT EXISTS roadmap_reviews ("
                    "track_id TEXT PRIMARY KEY, reviewer TEXT NOT NULL, syllabus_version TEXT NOT NULL,"
                    "status TEXT NOT NULL, source_urls TEXT NOT NULL, reviewed_at INTEGER NOT NULL)"
                )
                rows = db.execute("SELECT * FROM roadmap_reviews").fetchall()
            return json_response(self, 200, {
                "reviews": [
                    {**dict(row), "source_urls": json.loads(row["source_urls"])}
                    for row in rows
                ]
            })
        return json_response(self, 404, {"error": "Not found"})

    def do_POST(self):
        METRICS["requests"] += 1
        path = urlparse(self.path).path
        payload = read_json(self)
        if payload is None:
            return json_response(self, 400, {"error": "Invalid JSON"})
        if path == "/api/register":
            if rate_limited(self, "register"):
                return json_response(self, 429, {"error": "Too many registration attempts"})
            username = str(payload.get("username", "")).strip().lower()
            name = str(payload.get("name", "")).strip()
            email = str(payload.get("email", "")).strip().lower()
            password = str(payload.get("password", ""))
            if not username or not name or "@" not in email or len(password) < 6:
                return json_response(self, 400, {"error": "Valid username, name, email, and 6-character password are required"})
            salt = secrets.token_hex(16)
            account_id = secrets.token_urlsafe(18)
            try:
                with connect() as db:
                    role = "admin" if username in {
                        item.strip().lower() for item in os.environ.get("ADMIN_USERNAMES", "").split(",")
                        if item.strip()
                    } else "member"
                    db.execute(
                        "INSERT INTO accounts(id,username,name,email,salt,password_hash,created_at,role) "
                        "VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                        (account_id, username, name, email, salt, hash_password(password, salt), int(time.time()), role),
                    )
                    db.execute(
                        "INSERT INTO member_data(account_id,data,updated_at) VALUES (?, ?, ?)",
                        (account_id, json.dumps({"profile": {"name": name, "email": email}}), int(time.time())),
                    )
                    db.execute("INSERT INTO audit_log(account_id,action,created_at) VALUES (?, ?, ?)", (account_id, "register", int(time.time())))
            except sqlite3.IntegrityError:
                return json_response(self, 409, {"error": "Username or email already registered"})
            except Exception as error:
                if psycopg and isinstance(error, psycopg.errors.UniqueViolation):
                    return json_response(self, 409, {"error": "Username or email already registered"})
                raise
            return json_response(self, 201, {"accountId": account_id})

        if path == "/api/login":
            if rate_limited(self, "login"):
                return json_response(self, 429, {"error": "Too many login attempts"})
            identifier = str(payload.get("identifier", "")).strip().lower()
            password = str(payload.get("password", ""))
            with connect() as db:
                account = db.execute(
                    "SELECT * FROM accounts WHERE username=? OR email=?", (identifier, identifier)
                ).fetchone()
            if account and account["locked_until"] > int(time.time()):
                return json_response(self, 423, {"error": "Account temporarily locked"})
            if not account or hash_password(password, account["salt"]) != account["password_hash"]:
                if account:
                    failures = account["failed_attempts"] + 1
                    locked_until = int(time.time()) + (15 * 60 if failures >= 5 else 0)
                    with connect() as db:
                        db.execute(
                            "UPDATE accounts SET failed_attempts=?, locked_until=? WHERE id=?",
                            (failures, locked_until, account["id"]),
                        )
                return json_response(self, 401, {"error": "Incorrect username/email or password"})
            with connect() as db:
                db.execute(
                    "UPDATE accounts SET failed_attempts=0, locked_until=0, last_login_ip=? WHERE id=?",
                    (self.client_address[0], account["id"]),
                )
            if account["last_login_ip"] and account["last_login_ip"] != self.client_address[0]:
                report_error(
                    "login_ip_change",
                    f"Account {account['username']} logged in from a new IP address"
                )
            token = secrets.token_urlsafe(32)
            with connect() as db:
                db.execute(
                    "INSERT INTO sessions(token,account_id,expires_at) VALUES (?, ?, ?)",
                    (token, account["id"], int(time.time()) + 30 * 24 * 60 * 60),
                )
                db.execute("INSERT INTO audit_log(account_id,action,created_at) VALUES (?, ?, ?)", (account["id"], "login", int(time.time())))
            secure = "Secure; " if os.environ.get("COOKIE_SECURE", "0") == "1" else ""
            same_site = "None" if secure else "Lax"
            csrf_token = secrets.token_urlsafe(24)
            cookie = f"study_agent_session={token}; HttpOnly; {secure}SameSite={same_site}; Path=/; Max-Age={30*24*60*60}"
            csrf_cookie = f"study_agent_csrf={csrf_token}; {secure}SameSite={same_site}; Path=/; Max-Age={30*24*60*60}"
            return json_response(
                self,
                200,
                {"token": token, "csrfToken": csrf_token, "accountId": account["id"], "name": account["name"]},
                cookie=[cookie, csrf_cookie],
            )
        public_mutating_paths = {
            "/api/request-password-reset",
            "/api/reset-password",
            "/api/verify-email"
        }
        if path not in public_mutating_paths and not csrf_valid(self):
            return json_response(self, 403, {"error": "CSRF validation failed"})
        if path == "/api/logout":
            account_id = account_from_token(self)
            if not account_id:
                return json_response(self, 401, {"error": "Authentication required"})
            with connect() as db:
                db.execute("DELETE FROM sessions WHERE account_id=?", (account_id,))
            secure = "Secure; " if os.environ.get("COOKIE_SECURE", "0") == "1" else ""
            same_site = "None" if secure else "Lax"
            cookie = f"study_agent_session=; HttpOnly; {secure}SameSite={same_site}; Path=/; Max-Age=0"
            return json_response(self, 200, {"loggedOut": True}, cookie=cookie)
        if path == "/api/logout-all":
            account_id = account_from_token(self)
            if not account_id:
                return json_response(self, 401, {"error": "Authentication required"})
            with connect() as db:
                db.execute("DELETE FROM sessions WHERE account_id=?", (account_id,))
            secure = "Secure; " if os.environ.get("COOKIE_SECURE", "0") == "1" else ""
            same_site = "None" if secure else "Lax"
            cookie = f"study_agent_session=; HttpOnly; {secure}SameSite={same_site}; Path=/; Max-Age=0"
            return json_response(self, 200, {"loggedOutAll": True}, cookie=cookie)
        if path == "/api/mentor":
            if rate_limited(self, "mentor"):
                return json_response(self, 429, {"error": "Too many mentor requests"})
            account_id = account_from_token(self)
            if not account_id:
                return json_response(self, 401, {"error": "Authentication required"})
            if not ai_quota_available(account_id):
                return json_response(self, 429, {"error": "Daily AI quota or cost limit reached"})
            prompt = str(payload.get("prompt", "")).strip()
            mode = str(payload.get("mode", "explain"))
            context = str(payload.get("context", "current roadmap"))
            if not prompt:
                return json_response(self, 400, {"error": "Prompt is required"})
            try:
                answer = provider_mentor_response(prompt, mode, context)
                if os.environ.get("AI_PROVIDER_URL"):
                    METRICS["ai_calls"] += 1
                    METRICS["estimated_ai_cost"] += AI_COST_PER_CALL
                    record_ai_usage(account_id)
            except Exception:
                answer = None
            answer = answer or local_mentor_response(prompt, mode, context)
            return json_response(self, 200, {"answer": answer, "provider": "configured" if os.environ.get("AI_PROVIDER_URL") else "local"})
        if path == "/api/request-verification":
            account_id = account_from_token(self)
            if not account_id:
                return json_response(self, 401, {"error": "Authentication required"})
            token = secrets.token_urlsafe(24)
            with connect() as db:
                db.execute("UPDATE accounts SET verification_token=? WHERE id=?", (token, account_id))
            response = {"sent": True}
            verify_url = f"{APP_PUBLIC_URL.rstrip('/')}/index.html?verify={token}"
            response["emailSent"] = send_email(
                account_email(account_id),
                "Verify your Personal AI Study Agent account",
                f"Open this link to verify your account: {verify_url}",
                email_template(
                    "Verify your account",
                    "Confirm your email to secure your Personal AI Study Agent account.",
                    verify_url,
                    "Verify email"
                ),
            )
            if os.environ.get("DEV_AUTH_TOKENS") == "1":
                response["verificationToken"] = token
            return json_response(self, 200, response)
        if path == "/api/verify-email":
            token = str(payload.get("token", ""))
            with connect() as db:
                updated = db.execute(
                    "UPDATE accounts SET email_verified=1, verification_token=NULL WHERE verification_token=?",
                    (token,),
                )
                if updated.rowcount == 0:
                    return json_response(self, 400, {"error": "Verification token is invalid"})
            return json_response(self, 200, {"verified": True})
        if path == "/api/request-password-reset":
            if rate_limited(self, "reset"):
                return json_response(self, 429, {"error": "Too many reset attempts"})
            identifier = str(payload.get("identifier", "")).strip().lower()
            token = secrets.token_urlsafe(32)
            with connect() as db:
                db.execute(
                    "UPDATE accounts SET reset_token=?, reset_expires=? WHERE username=? OR email=?",
                    (token, int(time.time()) + 3600, identifier, identifier),
                )
            response = {"sent": True}
            reset_url = f"{APP_PUBLIC_URL.rstrip('/')}/index.html?reset={token}"
            response["emailSent"] = send_email(
                account_email_for_identifier(identifier),
                "Reset your Personal AI Study Agent password",
                f"Open this link to reset your password: {reset_url}",
                email_template(
                    "Reset your password",
                    "This link expires in one hour. If you did not request it, ignore this email.",
                    reset_url,
                    "Reset password"
                ),
            )
            if os.environ.get("DEV_AUTH_TOKENS") == "1":
                response["resetToken"] = token
            return json_response(self, 200, response)
        if path == "/api/reset-password":
            token = str(payload.get("token", ""))
            password = str(payload.get("password", ""))
            if len(password) < 6:
                return json_response(self, 400, {"error": "Password must be at least 6 characters"})
            with connect() as db:
                account = db.execute(
                    "SELECT id,salt FROM accounts WHERE reset_token=? AND reset_expires>?",
                    (token, int(time.time())),
                ).fetchone()
                if not account:
                    return json_response(self, 400, {"error": "Reset token is invalid or expired"})
                salt = secrets.token_hex(16)
                db.execute(
                    "UPDATE accounts SET salt=?, password_hash=?, reset_token=NULL, reset_expires=NULL WHERE id=?",
                    (salt, hash_password(password, salt), account["id"]),
                )
            return json_response(self, 200, {"reset": True})
        if path == "/api/verified-pyq":
            account_id = account_from_token(self)
            if not account_id or account_role(account_id) != "admin":
                return json_response(self, 403, {"error": "Admin access required"})
            required = ["track_id", "module_id", "year", "exam", "source_url", "question", "options", "answer", "explanation"]
            if any(key not in payload for key in required):
                return json_response(self, 400, {"error": "Verified PYQ fields are incomplete"})
            if not str(payload["source_url"]).startswith(("https://", "http://")):
                return json_response(self, 400, {"error": "A verified source URL is required"})
            if not isinstance(payload["options"], list) or len(payload["options"]) < 2:
                return json_response(self, 400, {"error": "Options must be a list with at least two choices"})
            if not isinstance(payload["answer"], int) or payload["answer"] < 0 or payload["answer"] >= len(payload["options"]):
                return json_response(self, 400, {"error": "Answer index is outside the options list"})
            if int(payload["year"]) < 1900 or int(payload["year"]) > int(time.strftime("%Y")):
                return json_response(self, 400, {"error": "Year is invalid"})
            with connect() as db:
                db.execute(
                    "INSERT INTO verified_pyq(id,track_id,module_id,year,exam,source_url,question,options,answer,explanation,verified_at,verified_by) "
                    "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                    (
                        secrets.token_urlsafe(16),
                        payload["track_id"],
                        payload["module_id"],
                        int(payload["year"]),
                        payload["exam"],
                        payload["source_url"],
                        payload["question"],
                        json.dumps(payload["options"]),
                        int(payload["answer"]),
                        payload["explanation"],
                        int(time.time()),
                        account_id,
                    ),
                )
            return json_response(self, 201, {"saved": True})
        if path == "/api/project-review":
            account_id = account_from_token(self)
            if not account_id:
                return json_response(self, 401, {"error": "Authentication required"})
            track_id = str(payload.get("track_id", ""))
            if not track_id:
                return json_response(self, 400, {"error": "Track is required"})
            review_id = secrets.token_urlsafe(16)
            with connect() as db:
                db.execute(
                    "INSERT INTO project_reviews(id,account_id,track_id,status,requested_at) "
                    "VALUES (?, ?, ?, 'pending', ?)",
                    (review_id, account_id, track_id, int(time.time())),
                )
            return json_response(self, 201, {"reviewId": review_id, "status": "pending"})
        if path == "/api/project-review/decision":
            account_id = account_from_token(self)
            if not account_id or account_role(account_id) != "admin":
                return json_response(self, 403, {"error": "Admin access required"})
            review_id = str(payload.get("review_id", ""))
            status = str(payload.get("status", ""))
            score = payload.get("score")
            feedback = str(payload.get("feedback", ""))
            if status not in {"approved", "rejected", "needs-work"}:
                return json_response(self, 400, {"error": "Invalid review status"})
            with connect() as db:
                db.execute(
                    "UPDATE project_reviews SET status=?,score=?,feedback=?,reviewed_at=?,reviewer_id=? "
                    "WHERE id=?",
                    (status, score, feedback, int(time.time()), account_id, review_id),
                )
            return json_response(self, 200, {"updated": True})
        if path == "/api/roadmap-review":
            account_id = account_from_token(self)
            if not account_id or account_role(account_id) != "admin":
                return json_response(self, 403, {"error": "Admin access required"})
            required = ["track_id", "reviewer", "syllabus_version", "status", "source_urls"]
            if any(key not in payload for key in required):
                return json_response(self, 400, {"error": "Roadmap review fields are incomplete"})
            if payload["status"] not in {"draft", "reviewed", "needs-review"}:
                return json_response(self, 400, {"error": "Invalid roadmap review status"})
            with connect() as db:
                db.execute(
                    "CREATE TABLE IF NOT EXISTS roadmap_reviews ("
                    "track_id TEXT PRIMARY KEY, reviewer TEXT NOT NULL, syllabus_version TEXT NOT NULL,"
                    "status TEXT NOT NULL, source_urls TEXT NOT NULL, reviewed_at INTEGER NOT NULL)"
                )
                db.execute(
                    "INSERT INTO roadmap_reviews(track_id,reviewer,syllabus_version,status,source_urls,reviewed_at) "
                    "VALUES (?, ?, ?, ?, ?, ?) "
                    "ON CONFLICT(track_id) DO UPDATE SET reviewer=excluded.reviewer,"
                    "syllabus_version=excluded.syllabus_version,status=excluded.status,"
                    "source_urls=excluded.source_urls,reviewed_at=excluded.reviewed_at",
                    (
                        payload["track_id"],
                        payload["reviewer"],
                        payload["syllabus_version"],
                        payload["status"],
                        json.dumps(payload["source_urls"]),
                        int(time.time()),
                    ),
                )
            return json_response(self, 201, {"saved": True})
        return json_response(self, 404, {"error": "Not found"})

    def do_PUT(self):
        METRICS["requests"] += 1
        path = urlparse(self.path).path
        if path != "/api/data":
            return json_response(self, 404, {"error": "Not found"})
        if not csrf_valid(self):
            return json_response(self, 403, {"error": "CSRF validation failed"})
        account_id = account_from_token(self)
        if not account_id:
            return json_response(self, 401, {"error": "Authentication required"})
        payload = read_json(self)
        if payload is None:
            return json_response(self, 400, {"error": "Invalid JSON"})
        client_updated_at = payload.get("_updatedAt", 0)
        with connect() as db:
            current = db.execute(
                "SELECT updated_at,data FROM member_data WHERE account_id=?",
                (account_id,),
            ).fetchone()
            if current and client_updated_at and current["updated_at"] * 1000 > client_updated_at:
                return json_response(self, 409, {
                    "error": "Data conflict",
                    "serverData": json.loads(current["data"]),
                    "serverUpdatedAt": current["updated_at"]
                })
            db.execute(
                "INSERT INTO member_data(account_id,data,updated_at) VALUES (?, ?, ?) "
                "ON CONFLICT(account_id) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at",
                (account_id, json.dumps(payload), int(time.time())),
            )
        return json_response(self, 200, {"saved": True})

    def do_DELETE(self):
        METRICS["requests"] += 1
        if urlparse(self.path).path != "/api/data":
            return json_response(self, 404, {"error": "Not found"})
        if not csrf_valid(self):
            return json_response(self, 403, {"error": "CSRF validation failed"})
        account_id = account_from_token(self)
        if not account_id:
            return json_response(self, 401, {"error": "Authentication required"})
        with connect() as db:
            db.execute("DELETE FROM sessions WHERE account_id=?", (account_id,))
            db.execute("DELETE FROM member_data WHERE account_id=?", (account_id,))
            db.execute("DELETE FROM accounts WHERE id=?", (account_id,))
        return json_response(self, 200, {"deleted": True})


if __name__ == "__main__":
    initialize_database()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"Personal AI Study Agent API running at http://127.0.0.1:{PORT}")
    server.serve_forever()
