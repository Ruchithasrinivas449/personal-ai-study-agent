import os
import time
from contextlib import closing

import server


def run_migrations():
    migrations_dir = os.path.join(os.path.dirname(__file__), "migrations")
    with closing(server.connect()) as db:
        db.executescript(
            "CREATE TABLE IF NOT EXISTS schema_migrations "
            "(version TEXT PRIMARY KEY, applied_at INTEGER NOT NULL)"
        )
        applied = {
            row["version"]
            for row in db.execute("SELECT version FROM schema_migrations").fetchall()
        }
        for filename in sorted(os.listdir(migrations_dir)):
            if not filename.endswith(".sql") or filename in applied:
                continue
            path = os.path.join(migrations_dir, filename)
            with open(path, "r", encoding="utf-8") as migration:
                sql = migration.read()
                if server.DATABASE_URL:
                    sql = sql.replace("id INTEGER PRIMARY KEY", "id BIGSERIAL PRIMARY KEY")
                db.executescript(sql)
            db.execute(
                "INSERT INTO schema_migrations(version,applied_at) VALUES (?, ?)",
                (filename, int(time.time())),
            )


if __name__ == "__main__":
    run_migrations()
    print("Migrations complete.")
