"""Exercise lookup with disposable local files and Git objects only."""
from pathlib import Path
import json
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/ooda/scripts"))
from resolve import resolve


class LookupTest(unittest.TestCase):
    identifier = "0dcba987-aaaa-bbbb-cccc-000012345678"

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        root = Path(folder.name)
        roles = root / "roles"
        roles.mkdir()
        (roles / "README.md").write_text("[A](a.md)")
        (roles / "a.md").write_text("https://github.com/example/work/blob/main/CHECKPOINT.md")
        self.binding = root / "binding.json"
        self.binding.write_text(json.dumps({"bundle_root": str(root), "revision": "test"}))
        self.work = root / "work"
        self.work.mkdir()
        self.git("init", "-q")
        self.git("remote", "add", "origin", "https://github.com/example/work.git")
        (self.work / "CHECKPOINT.md").write_text("[A 0dcba987](case.md)")
        (self.work / "DECISIONS.md").write_text("\nA 123456\nB 654321\n")
        (self.work / "Source one.md").write_text("123456")
        (self.work / "Source two.md").write_text("123456")
        self.git("add", ".")
        self.git("-c", "user.name=Test", "-c", "user.email=test@example.org",
                 "-c", "commit.gpgsign=false", "commit", "-qm", "test")
        self.git("update-ref", "refs/remotes/origin/main", "HEAD")

    def git(self, *args):
        subprocess.run(["git", "-C", str(self.work), *args], check=True, capture_output=True)

    def lookup(self, case):
        return resolve("A", self.binding, self.work, case)

    def test_lookup_preserves_local_and_tracked_evidence(self):
        (self.work / "DECISIONS.md").write_text("A 123456\n")
        results = self.lookup("A 123456")["work"]
        records = results["records"]
        self.assertEqual([r["lines"] for r in records if "file" in r], [[1]])
        tracked = {r["path"]: r for r in records if "revision" in r}
        self.assertEqual(tracked["DECISIONS.md"]["lines"], [2])
        self.assertEqual({r["path"] for r in records if r.get("matched_id") == "123456"},
                         {"Source one.md", "Source two.md"})
        self.assertEqual(self.lookup("B 654321")["work"]["records"][0]["lines"], [3])
        self.assertFalse(self.lookup("12345")["work"]["records"])

    def test_prefix_is_only_a_lead(self):
        path = self.work / "case.md"
        path.write_text("0dcba987")
        possible = self.lookup(self.identifier)
        self.assertFalse(possible["work"]["cases"])
        self.assertTrue(any("Prefix only" in g for g in possible["gaps"]))
        path.write_text(self.identifier)
        match = self.lookup("A " + self.identifier)
        self.assertEqual(match["work"]["cases"], [str(path.resolve())])
        self.assertTrue(any("untracked" in g for g in match["gaps"]))
        self.assertFalse(self.lookup(self.identifier[:-1] + "9")["work"]["cases"])

    def test_id_in_another_section_only_returns_the_matching_lines(self):
        (self.work / "case.md").write_text("# Old\n\n# Other\nID" + self.identifier)
        for label in (self.identifier[:8], self.identifier):
            with self.subTest(label=label):
                (self.work / "CHECKPOINT.md").write_text(f"[A {label}](case.md#old)")
                state = self.lookup(self.identifier)["work"]
                self.assertFalse(state["sections"])
                self.assertFalse(state["cases"])
                self.assertEqual(state["records"][-1]["lines"], [4])

    def test_id_joined_to_a_label(self):
        (self.work / "CHECKPOINT.md").write_text("A exactID" + self.identifier + "\nB key" + self.identifier)
        state = self.lookup(self.identifier)["work"]
        self.assertEqual(state["records"][0]["lines"], [1, 2])
        self.assertEqual(self.lookup("A " + self.identifier)["work"]["records"][0]["lines"], [1])
        self.assertFalse(self.lookup("C " + self.identifier)["work"]["records"])

    def test_wrong_checkout_and_ambiguous_role(self):
        folder = self.work / "projects"
        folder.mkdir()
        with self.assertRaisesRegex(ValueError, "root"):
            resolve("A", self.binding, folder, "A")
        self.git("remote", "set-url", "origin", "https://github.com/example/other.git")
        with self.assertRaisesRegex(ValueError, "does not match"):
            self.lookup("A")
        (self.binding.parent / "roles/README.md").write_text("[A](a.md) [A](b.md)")
        with self.assertRaisesRegex(ValueError, "single selection"):
            self.lookup("A")


if __name__ == "__main__":
    unittest.main()
