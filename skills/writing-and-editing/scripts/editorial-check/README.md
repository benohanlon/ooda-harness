# Editorial check

Compare two drafts locally. Inspect the table and full diff before deciding whether to change anything. The checker leaves both drafts untouched.

## Run

Requires Node.js 20 or later and Git on PATH. There are no package installs, model calls, network requests or external services. Inputs are UTF-8 text or Markdown, at most 2 MiB each.

From this directory:

```powershell
node .\editorial-check.mjs .\examples\original.md .\examples\edited.md --protect "Alex Chen" --out .\examples\review.md
```

This writes `review.md` and `review.diff`. Omit `--out` to print the report. Existing reports at the chosen paths are replaced. Output files must be separate regular files and cannot alias either input. Git compares temporary copies of the original bytes which are removed after the comparison. Reports contain filenames and passages from your drafts. Keep them as private as the drafts.

Repeat `--protect` for exact names or phrases that must survive. A protected phrase must appear in the original prose. The tool checks exact, case-sensitive occurrence counts with word boundaries, not all proper names automatically.

```powershell
node .\editorial-check.mjs original.md edited.md --protect "Alex Chen" --protect "regional theatre" --out review.md
node --test .\editorial-check.test.mjs
```

Findings exit 0 because they need judgement. Usage, file or diff failures exit 2.

## What it checks

| Check | Observation | Limit |
| --- | --- | --- |
| Quantities | Removed/added numbers, percentages and common currency/magnitude forms | Equivalent forms such as $1 million and $1,000,000 still differ. Dates are numeric tokens, not interpreted dates. |
| URLs | Removed/added HTTP(S) destinations | Does not open or verify links. |
| Quotations | Changed direct double-quoted wording | Does not parse nested or multiline quotations, single-quoted speech or verify attribution. |
| Certainty | Changes in counts of lowercase can, could, may, might, will, would, must and should | Cannot recognise all changes in certainty or associate the same words with their claims. |
| Negation | Changed counts of selected negative words and contractions | Can expose a reversed promise; cannot establish what each negative applies to. |
| Ownership | Changed counts of selected action and assistance verbs | Cannot determine responsibility or causal contribution. |
| Status | Changed counts of selected proposal, approval and delivery words | Cannot verify whether anything was actually approved, sent, installed or delivered. |
| Protected text | Changed counts of supplied names or phrases | Exact matching, including case, punctuation and word boundaries. |
| Stock wording | Selected introductions, closers and contrast formulas | A match is not proof that the wording is bad or AI-written. |
| Repetition | Repeated sentences, three consecutive matching openings, three or more bold list labels | Deliberate rhythm, necessary terminology and useful formatting remain valid. |

Content checks compare document-wide occurrence counts. Reordering alone does not trigger them. Removed and added items in the same report row are not necessarily direct replacements. The full diff supplies local context and exposes changes that counts miss.

Style observations distinguish an existing pattern from a newly introduced one and show both passages where available. An existing pattern is not a new defect. Keep accepted choices unless the current brief or an actual defect justifies changing them. Each report fingerprints the exact input bytes with SHA-256 and includes a review-coverage table. Neither the fingerprints nor the coverage table establish that the original is the accepted version or that the guidance was applied.

The Markdown masking is deliberately limited: it excludes fenced/indented code, single-line inline code, blockquotes and leading YAML front matter. Direct double-quoted passages are compared as quoted wording and excluded from style checks. It is not a complete Markdown parser. Prose inside HTML, complex nested lists and unusual quote conventions may need manual review.

## Use with Writing and Editing

When comparing two local drafts would help, run this command against the accepted original and draft. If Node or Git is unavailable, compare the drafts directly. Inspect the table with the diff. Apply the existing skill's checks for the brief, reader, evidence, meaning and voice. An empty report does not establish editorial acceptance. This tool can miss a polished rewrite that keeps the numbers but loses the author's point.
