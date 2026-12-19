"""Find one chosen role and its evidence. Read-only, local and independent of any CRM."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import unquote


def text(path):
    return path.read_text(encoding="utf-8-sig")


def inside(root, relative):
    root = root.resolve()
    path = (root / unquote(relative)).resolve()
    if not path.is_relative_to(root):
        raise ValueError("Reference outside the selected source")
    return path


def only(items, name):
    values = set(items)
    if len(values) != 1:
        raise ValueError(f"{name}: expected a single selection, found {len(values)}")
    return values.pop()


def git(work, *args):
    return subprocess.run(
        ["git", "--no-optional-locks", "-C", str(work), *args],
        check=True, capture_output=True, encoding="utf-8", timeout=10,
    ).stdout.rstrip("\r\n")


def work_identity(work, remote):
    if Path(git(work, "rev-parse", "--show-toplevel")).resolve() != work.resolve():
        raise ValueError("Supply the root of the chosen work checkout")
    actual = git(work, "remote", "get-url", "origin")
    name = re.search(r"^(?:https://|git@|ssh://git@)github\.com[:/]([^/]+/[^/]+)/?$", actual, re.I)
    if not name or name[1].removesuffix(".git").casefold() != remote.casefold():
        raise ValueError("Work checkout does not match the chosen role")
    state = {"local": git(work, "rev-parse", "HEAD")}
    try:
        state["tracked_main"] = git(work, "rev-parse", "--verify", "refs/remotes/origin/main")
    except subprocess.CalledProcessError:
        state["tracked_main"] = None
    return state


UUID = re.compile(r"(?:(?<![0-9a-f])|(?<=id))[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}(?![0-9a-f])")


def tokens(value):
    # Keep complete identifiers together. Separate fragments are not an identity.
    value = value.casefold()
    return set(UUID.findall(value)).union(re.findall(r"\w+", UUID.sub(" ", value)))


def case_ids(terms):
    """Recognise UUIDs, vacancy numbers and mixed case codes without splitting them."""
    return [word for word in terms if UUID.fullmatch(word)
            or (word.isdecimal() and len(word) >= 4)
            or (len(word) >= 8 and word.isalnum() and not word.isalpha())]


def identifies_row(content, anchor, identifier):
    """Only a unique, explicit row anchor beside a full ID identifies that row."""
    label = re.escape(unquote(anchor).casefold())
    mark = re.compile(rf"""<a\s+(?:id|name)=["']{label}["']\s*></a>""")
    rows = [line for line in content.splitlines() if mark.search(line)]
    return (len(rows) == 1 and len(mark.findall(rows[0])) == 1
            and rows[0].lstrip().startswith("|")
            and mark.match(rows[0].lstrip()[1:].lstrip()) is not None
            and identifier in tokens(rows[0]))


def record_locations(work, tracked, locate, terms):
    """Separate working evidence from the last locally tracked main. Return locators only."""
    for name in ("CHECKPOINT.md", "DECISIONS.md"):
        path = locate(work, name)
        local = text(path) if path.is_file() else None
        versions = [({"file": str(path)}, local)]
        if tracked and git(work, "ls-tree", "--name-only", tracked, "--", name):
            saved = git(work, "cat-file", "blob", f"{tracked}:{name}")
            if local is None or saved != local.rstrip("\r\n"):
                versions.append(({"revision": tracked, "path": name}, saved))
        for source, body in versions:
            lines = [i for i, line in enumerate((body or "").splitlines(), 1)
                     if terms.issubset(tokens(line))]
            if lines:
                yield {**source, "lines": lines}

    # The original evidence can be in a different document even when the log matches.
    ids = case_ids(terms)
    if tracked and len(ids) == 1:
        try:
            flags = "-IilFz" if UUID.fullmatch(ids[0]) else "-IilwFz"
            sources = git(work, "grep", flags, "-e", ids[0], tracked, "--", "*.md")
        except subprocess.CalledProcessError as exc:
            if exc.returncode != 1:
                raise
        else:
            for source in filter(None, sources.split("\0")):
                path = source.split(":", 1)[1]
                if path not in ("CHECKPOINT.md", "DECISIONS.md"):
                    yield {"revision": tracked, "path": path, "matched_id": ids[0]}


def resolve(role, binding, work=None, case=None, *, locate=inside):
    """Return sources, not a judgement. A review can supply a read-through file overlay."""
    config = json.loads(text(binding))
    home = Path(config["bundle_root"])
    team = locate(home, "roles/README.md")
    name = role.strip().casefold()
    # Follow the chosen directory's link. Display names need not equal filenames.
    card = only((href for label, href in re.findall(
        r"\[([^\[\]\n]+)\]\(([\w.-]+\.md)\)", text(team))
        if label.split("·", 1)[0].strip().casefold() == name), "Chosen role")
    profile = locate(home, "roles/" + card)
    body = text(profile)
    result = {"role": role, "profile": str(profile), "team": str(team),
              "private_base": config["revision"], "selected": {}, "gaps": []}
    gaps = result["gaps"]
    routes = config.get("shared_reference_routes", [])
    for label in ("reference", "soul", "common", "arrangement"):
        key = r"(?:reference|shared-role)" if label == "reference" else label
        if label == "arrangement" and not re.search(r"(?m)^\[arrangement\]:", body):
            continue
        refs = re.findall(
            rf"(?m)^\[{key}\]:\s*https://github\.com/([^/]+/[^/]+)/blob/([0-9a-f]{{40}})/([^#\s]+)", body)
        if len(set(refs)) != 1:
            gaps.append(f"Check the selected {label} in the private contract")
            continue
        repo, sha, rel = refs[0]
        roots = {r["local_root"] for r in routes
                 if (r["repository"], r["revision"]) == (repo, sha)}
        if len(roots) != 1:
            gaps.append(f"Resolve {repo}@{sha} for {label}")
            continue
        path = inside(Path(roots.pop()), rel)
        source = {"revision": sha, "file": str(path)}
        # A separate arrangement can be pinned independently of the common contract.
        if label == "arrangement" and source == result["selected"].get("common"):
            continue
        result["selected"][label] = source
        if not path.is_file():
            gaps.append(f"Unavailable selected file: {rel}")
    for key, path in (("measures", "units-of-account.md"), ("private_guidance", "AGENTS.md")):
        src = locate(home, path)
        if src.is_file():
            result[key] = str(src)
        else:
            gaps.append(f"Missing {path}")

    targets = set(re.findall(r"https://github\.com/([^/]+/[^/]+)/blob/main/CHECKPOINT\.md\b", body))
    if len(targets) != 1:
        gaps.append("Find the current work home in the selected profile")
        return result
    repo = targets.pop()
    result["work_home"] = f"https://github.com/{repo}/blob/main/CHECKPOINT.md"
    if not work:
        gaps.append("No authorised local work checkout supplied")
        return result
    state = result["work"] = work_identity(work, repo)
    if state["local"] != state.get("tracked_main"):
        gaps.append("Local HEAD differs from tracked main or main is unavailable. Compare both with local changes.")
    changed = git(work, "status", "--porcelain", "--untracked-files=all", "--",
                  "CHECKPOINT.md", "DECISIONS.md")
    if changed:
        gaps.append("Working records have local changes. Compare dated evidence with tracked main.")
    point = locate(work, "CHECKPOINT.md")
    state["checkpoint"] = str(point)
    if not point.is_file():
        gaps.append("Local checkpoint unavailable")
    if not case:
        return result

    # Follow matching source links. A case name or native ID may identify several records.
    query = case.strip().casefold()
    terms = tokens(query)
    if not terms:
        raise ValueError("Provide a case name or identifier")
    tracked = state.get("tracked_main")
    records = state["records"] = list(record_locations(work, tracked, locate, terms))
    checkpoint = text(point) if point.is_file() else ""
    links = re.findall(r"\[([^\]\n]+)\]\(([^)\s#]+\.md)(?:#([^)\s]*))?\)", checkpoint)
    matches = set()
    ids = case_ids(terms)
    requested = ids[0] if len(ids) == 1 else None
    full_id = requested if requested and UUID.fullmatch(requested) else None
    prefix_terms = (terms - {full_id}) | {full_id[:8]} if full_id else None
    for title, rel, anchor in links:
        if re.match(r"^[a-z]+:|^[/\\]", rel, re.I):
            continue
        label = tokens(title + " " + rel + " " + anchor)
        exact = terms.issubset(label)
        if not exact and not (prefix_terms and prefix_terms.issubset(label)):
            continue
        if requested:
            candidate = locate(work, rel)
            content = text(candidate).casefold() if candidate.is_file() else ""
            confirmed = requested
            # A checkpoint may use the first eight characters of a UUID as a handle.
            if re.fullmatch(r"[0-9a-f]{8}", requested):
                possible = {value for value in UUID.findall(content) if value.startswith(requested)}
                if len(possible) > 1:
                    gaps.append(f"Several identifiers share this prefix in {rel}. Check the complete ID.")
                    continue
                if possible:
                    confirmed = possible.pop()
            if confirmed not in tokens(content):
                if exact:
                    gaps.append(f"The destination does not confirm the identifier in the link to {rel}.")
                elif not any(value.startswith(full_id[:8]) for value in UUID.findall(content)):
                    gaps.append(f"Prefix only in the link to {rel}. Verify the full identifier at the source.")
                continue
            # A section heading can locate an ordinary case file. A decision table
            # needs the identifier at the unique row, even when it occurs elsewhere.
            table = re.search(r"(?m)^[ \t]*\|[ \t]*<a\s+(?:id|name)=", content)
            if anchor and (UUID.fullmatch(confirmed) or table) and not identifies_row(content, anchor, confirmed):
                # A match elsewhere in the document cannot confirm the linked section.
                lines = [i for i, line in enumerate(content.splitlines(), 1) if confirmed in tokens(line)]
                lead = {"file": str(candidate), "lines": lines, "matched_id": confirmed}
                if lead not in records:
                    records.append(lead)
                gaps.append(f"Check the matching lines in {rel} before relying on #{anchor}.")
                continue
        matches.add((rel, anchor))
    state["cases"], state["sections"] = [], []
    for rel, anchor in sorted(matches):
        path = locate(work, rel)
        if not path.is_file():
            gaps.append(f"Unavailable case: {rel}")
            continue
        if str(path) not in state["cases"]:
            state["cases"].append(str(path))
            if not git(work, "ls-files", "--", unquote(rel)):
                gaps.append(f"Local case is untracked. Check continuity before changing checkout: {rel}")
        if anchor:
            state["sections"].append({"file": str(path), "anchor": anchor})
    if not state["cases"]:
        gaps.append("Only record locations found. Check the case identity, decisions and receipts."
                    if records else "No match in the checked sources. The case may exist elsewhere.")
    if len(state["cases"]) > 1 or len(state["sections"]) > 1:
        gaps.append("Multiple records match. Establish the exact identity and compare dates.")
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("role", help="Name in the private chosen-team directory")
    parser.add_argument("--binding", type=Path, required=True, help="Existing trusted profile binding JSON")
    parser.add_argument("--work", type=Path, help="Authorised local Git checkout of the role's work")
    parser.add_argument("--case", help="Name or identifier to locate in work records")
    args = parser.parse_args()
    try:
        result = resolve(args.role, args.binding, args.work, args.case)
    except (KeyError, OSError, ValueError, subprocess.SubprocessError) as exc:
        print(f"Check the chosen role and its original sources: {exc}", file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if not result["gaps"] else 1


if __name__ == "__main__":
    sys.exit(main())
