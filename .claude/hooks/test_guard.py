"""Run: python3 .claude/hooks/test_guard.py"""
import unittest

from guard import check


class GuardTest(unittest.TestCase):
    def test_blocks_dangerous_commands(self):
        for command in [
            "rm -rf build", "rm -fr /tmp/x", "rm -r -f x",
            "git push --force origin main", "git push -f", "git reset --hard HEAD~1",
            "psql -c 'DROP TABLE users;'", "psql -c 'delete from users;'",
            "npx prisma migrate reset", "cat .env", "cat backend/.env.local",
        ]:
            self.assertIsNotNone(check("Bash", {"command": command}), command)

    def test_allows_normal_commands(self):
        for command in [
            "rm notes.txt", "git push origin feature", "npm test",
            "psql -c 'delete from users where id = 1'", "cat .env.example", "grep -r envValue src",
        ]:
            self.assertIsNone(check("Bash", {"command": command}), command)

    def test_blocks_secrets_in_files(self):
        fake = "AKIA" + "A" * 16
        self.assertIsNotNone(check("Write", {"content": f"key='{fake}'"}))
        self.assertIsNotNone(check("Edit", {"new_string": f"key='{fake}'"}))

    def test_allows_env_lookup(self):
        self.assertIsNone(check("Write", {"content": "key = process.env.API_KEY"}))


if __name__ == "__main__":
    unittest.main()
