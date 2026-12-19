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

    def test_local_records_can_differ_even_at_the_same_commit(self):
        self.assertFalse(any("local changes" in g for g in self.lookup("A")["gaps"]))
        (self.work / "DECISIONS.md").write_text("A later observation")
        result = self.lookup("A")
        self.assertEqual(result["work"]["local"], result["work"]["tracked_main"])
        self.assertTrue(any("local changes" in g for g in result["gaps"]))

    def test_anchored_row_requires_full_id_at_that_unique_anchor(self):
        (self.work / "CHECKPOINT.md").write_text("[A 0dcba987](DECISIONS.md#event)")
        log = self.work / "DECISIONS.md"
        row = f'| <a id="event"></a> A | {self.identifier} |'
        log.write_text(row)
        match = self.lookup("A " + self.identifier)["work"]
        self.assertEqual(match["sections"], [{"file": str(log.resolve()), "anchor": "event"}])
        for other in (row + "\n" + row,
                      '| <a id="event"></a> A | 0dcba987 |\n| Other | ' + self.identifier + " |",
                      row.replace('id="event"', 'id="previous"')):
            log.write_text(other)
            self.assertFalse(self.lookup(self.identifier)["work"]["cases"])

    def test_id_in_another_section_only_returns_the_matching_lines(self):
        (self.work / "case.md").write_text("# Old\n\n# Other\nID" + self.identifier)
        for label in (self.identifier[:8], self.identifier):
            with self.subTest(label=label):
                (self.work / "CHECKPOINT.md").write_text(f"[A {label}](case.md#old)")
                state = self.lookup(self.identifier)["work"]
                self.assertFalse(state["sections"])
                self.assertFalse(state["cases"])
                self.assertEqual(state["records"][-1]["lines"], [4])

    def test_exact_link_label_cannot_substitute_for_the_source(self):
        (self.work / "CHECKPOINT.md").write_text(f"[A {self.identifier}](case.md)")
        path = self.work / "case.md"
        path.write_text(self.identifier[:-1] + "9")
        self.assertFalse(self.lookup(self.identifier)["work"]["cases"])
        path.write_text(self.identifier)
        self.assertTrue(self.lookup(self.identifier)["work"]["cases"])

    def test_case_codes_must_match_the_linked_row(self):
        for code in ("4384", "123456", "532EAE436D"):
            with self.subTest(code=code):
                (self.work / "CHECKPOINT.md").write_text(f"[A {code}](DECISIONS.md#event)")
                log = self.work / "DECISIONS.md"
                row = f'| <a id="event"></a> A | {code} |'
                log.write_text(row)
                self.assertTrue(self.lookup("A " + code)["work"]["sections"])
                log.write_text(row.replace(code, code[:-1] + "7") + f"\n| Other | {code} |")
                self.assertFalse(self.lookup("A " + code)["work"]["cases"])

    def test_short_handle_requires_unique_source(self):
        path = self.work / "case.md"
        path.write_text(self.identifier)
        self.assertTrue(self.lookup(self.identifier[:8])["work"]["cases"])
        path.write_text(self.identifier + "\n" + self.identifier[:-1] + "9")
        self.assertFalse(self.lookup(self.identifier[:8])["work"]["cases"])
        self.assertTrue(self.lookup(self.identifier)["work"]["cases"])

    def test_code_in_case_file_with_heading(self):
        (self.work / "CHECKPOINT.md").write_text("[A](case-532EAE436D.md#reply)")
        (self.work / "case-532EAE436D.md").write_text("# Reply\n532EAE436D")
        self.assertTrue(self.lookup("A 532EAE436D")["work"]["sections"])

    def test_profile_alias_and_separate_arrangement(self):
        root = self.binding.parent
        profile = root / "roles/a.md"
        config = json.loads(self.binding.read_text())
        sha, other = "a" * 40, "b" * 40
        config["shared_reference_routes"] = [
            {"local_root": str(root), "repository": "example/base", "revision": tag}
            for tag in (sha, other)]
        self.binding.write_text(json.dumps(config))
        base = "https://github.com/example/base/blob/"
        profile.write_text(f"[shared-role]: {base}{sha}/roles/a.md\n"
                           f"[common]: {base}{sha}/roles/README.md\n"
                           f"[arrangement]: {base}{other}/roles/README.md\n")
        selected = resolve("A", self.binding)["selected"]
        self.assertEqual(selected["reference"]["revision"], sha)
        self.assertEqual(selected["arrangement"]["revision"], other)
        profile.write_text(profile.read_text() + f"[reference]: {base}{other}/roles/a.md\n")
        self.assertNotIn("reference", resolve("A", self.binding)["selected"])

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
