import os
import tempfile
import unittest
import time
from contextlib import closing

os.environ["STUDY_AGENT_DB"] = os.path.join(tempfile.gettempdir(), f"study-agent-test-{os.getpid()}.db")

import server


class ServerTest(unittest.TestCase):
    def setUp(self):
        if os.path.exists(os.environ["STUDY_AGENT_DB"]):
            os.remove(os.environ["STUDY_AGENT_DB"])
        server.initialize_database()

    def test_password_hash_is_repeatable(self):
        salt = "abc123"
        self.assertEqual(server.hash_password("test123", salt), server.hash_password("test123", salt))
        self.assertNotEqual(server.hash_password("test123", salt), server.hash_password("wrong", salt))

    def test_database_initializes(self):
        with closing(server.connect()) as db:
            tables = db.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()
        self.assertIn("accounts", {row["name"] for row in tables})
        self.assertIn("member_data", {row["name"] for row in tables})

    def test_account_data_isolation(self):
        with closing(server.connect()) as db:
            db.execute(
                "INSERT INTO accounts(id,username,name,email,salt,password_hash,created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
                ("a", "alice", "Alice", "alice@example.com", "s", "h", int(time.time())),
            )
            db.execute(
                "INSERT INTO accounts(id,username,name,email,salt,password_hash,created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
                ("b", "bob", "Bob", "bob@example.com", "s", "h", int(time.time())),
            )
            db.execute(
                "INSERT INTO member_data(account_id,data,updated_at) VALUES (?, ?, ?)",
                ("a", '{"goal":"A"}', int(time.time())),
            )
            db.execute(
                "INSERT INTO member_data(account_id,data,updated_at) VALUES (?, ?, ?)",
                ("b", '{"goal":"B"}', int(time.time())),
            )
        with closing(server.connect()) as db:
            alice = db.execute("SELECT data FROM member_data WHERE account_id=?", ("a",)).fetchone()
            bob = db.execute("SELECT data FROM member_data WHERE account_id=?", ("b",)).fetchone()
        self.assertEqual(alice["data"], '{"goal":"A"}')
        self.assertEqual(bob["data"], '{"goal":"B"}')

    def test_reset_and_verification_columns_exist(self):
        with closing(server.connect()) as db:
            columns = {row["name"] for row in db.execute("PRAGMA table_info(accounts)").fetchall()}
        self.assertIn("email_verified", columns)
        self.assertIn("reset_token", columns)
        self.assertIn("verification_token", columns)
        self.assertIn("role", columns)
        self.assertIn("failed_attempts", columns)
        self.assertIn("locked_until", columns)
        self.assertIn("last_login_ip", columns)

    def test_verified_pyq_table_exists(self):
        with closing(server.connect()) as db:
            tables = {row["name"] for row in db.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()}
        self.assertIn("verified_pyq", tables)

    def test_ai_usage_and_project_review_tables_exist(self):
        with closing(server.connect()) as db:
            tables = {row["name"] for row in db.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()}
        self.assertIn("ai_usage", tables)
        self.assertIn("project_reviews", tables)

    def test_csrf_cookie_token_can_be_parsed(self):
        class Request:
            headers = {"Cookie": "study_agent_session=abc; study_agent_csrf=csrf123"}
        self.assertEqual(server.csrf_token_from_cookie(Request()), "csrf123")

    def test_email_template_contains_action_link(self):
        html = server.email_template("Verify", "Confirm your account", "https://example.com/verify", "Verify")
        self.assertIn("https://example.com/verify", html)
        self.assertIn("Verify", html)

    def test_roadmap_review_table_can_be_created(self):
        with closing(server.connect()) as db:
            db.execute(
                "CREATE TABLE IF NOT EXISTS roadmap_reviews ("
                "track_id TEXT PRIMARY KEY, reviewer TEXT NOT NULL, syllabus_version TEXT NOT NULL,"
                "status TEXT NOT NULL, source_urls TEXT NOT NULL, reviewed_at INTEGER NOT NULL)"
            )
            db.execute(
                "INSERT INTO roadmap_reviews(track_id,reviewer,syllabus_version,status,source_urls,reviewed_at)"
                " VALUES (?, ?, ?, ?, ?, ?)",
                ("ias", "Reviewer", "2026-v1", "reviewed", '["https://upsc.gov.in"]', 1),
            )
            row = db.execute("SELECT status FROM roadmap_reviews WHERE track_id=?", ("ias",)).fetchone()
        self.assertEqual(row["status"], "reviewed")


if __name__ == "__main__":
    unittest.main()
