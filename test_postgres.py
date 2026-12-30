import os
import unittest

import server


@unittest.skipUnless(os.environ.get("DATABASE_URL"), "DATABASE_URL is required")
class PostgresTest(unittest.TestCase):
    def test_postgres_connection_and_schema(self):
        server.initialize_database()
        with server.connect() as db:
            result = db.execute("SELECT 1 AS ok").fetchone()
        self.assertEqual(result["ok"], 1)


if __name__ == "__main__":
    unittest.main()
