import os
import unittest


class SecurityTest(unittest.TestCase):
    def test_secrets_are_not_committed(self):
        root = os.path.dirname(__file__)
        for filename in ("server.py", "app.js", ".env.example"):
            path = os.path.join(root, filename)
            with open(path, "r", encoding="utf-8") as source:
                content = source.read()
            self.assertNotIn("AIza", content)
            self.assertNotIn("sk-proj-", content)
            self.assertNotIn("password=\"real", content.lower())

    def test_security_headers_are_configured(self):
        with open(os.path.join(os.path.dirname(__file__), "server.py"), "r", encoding="utf-8") as source:
            content = source.read()
        self.assertIn("X-Content-Type-Options", content)
        self.assertIn("X-Frame-Options", content)
        self.assertIn("Content-Security-Policy", content)


if __name__ == "__main__":
    unittest.main()
