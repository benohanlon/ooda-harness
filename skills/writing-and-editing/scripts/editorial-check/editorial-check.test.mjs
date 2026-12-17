import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { compare, patterns, report } from './editorial-check.mjs';

const script = fileURLToPath(new URL('./editorial-check.mjs', import.meta.url));
const content = (a, b, protect = []) => compare(a, b, protect).filter((f) => f.kind === 'content');
const has = (findings, label) => findings.some((f) => f.finding === label);

const integrity = (a, b) => compare(a, b).filter((f) => f.kind === 'integrity');

test('explains an invisible change to a protected acronym', () => {
  const changes = compare('OODA', 'O\u200bODA', ['OODA']);
  assert.ok(has(changes, 'Protected text count changed'));
  const f = changes.find((row) => row.kind === 'integrity');
  assert.equal(f.finding, 'U+200B zero-width space');
  assert.equal(f.edited, 'L1:2');
  assert.equal(f.change, 'Edited only');
});

test('locates removed and embedded format characters in raw code point columns', () => {
  const rows = integrity('\ufeffA\r\n> 🦊\u00ad\u202e', 'A\n> 🦊\ufeff');
  assert.equal(rows.length, 3);
  assert.equal(rows[0].original, 'L2:4');
  assert.equal(rows[0].change, 'Original only');
  assert.equal(rows[1].finding, 'U+202E bidirectional control');
  assert.equal(rows[2].edited, 'L2:4');
});

test('keeps valid multilingual text and emoji intact during single-file review', () => {
  const input = 'می\u200cروم 👩\u200d💻 10\u202f000\u00a0€';
  const rows = integrity(input, input);
  assert.equal(rows.length, 4);
  assert.ok(rows.every((r) => r.change === 'In both drafts' && r.original === r.edited));
  assert.equal(integrity('Café 東京', 'Café 東京').length, 0);
});

test('a combining accent cannot silently extend a protected name', () => {
  const accented = 'Jose\u0301';
  assert.ok(has(compare('Jose', accented, ['Jose']), 'Protected text count changed'));
  assert.throws(() => compare(accented, accented, ['Jose']), /not found/u);
  assert.deepEqual(compare(accented, accented, [accented]), []);
});

test('bounds repeated locations without hiding the count', () => {
  const [f] = integrity('', '\u2060'.repeat(100));
  assert.match(f.edited, /L1:12 \(100 total\)$/u);
  assert.doesNotMatch(f.edited, /L1:13/u);
});

test('flags the agreed quantity, certainty, name, quotation and URL changes', () => {
  const original = fs.readFileSync(new URL('./examples/original.md', import.meta.url), 'utf8');
  const edited = fs.readFileSync(new URL('./examples/edited.md', import.meta.url), 'utf8');
  const findings = compare(original, edited, ['Alex Chen']);
  for (const label of ['Quantity inventory changed', 'Certainty inventory changed', 'Protected text count changed',
    'Quotation inventory changed', 'Url inventory changed', 'Stock introduction', 'Stock closing line']) {
    assert.ok(has(findings, label), label);
  }
  assert.match(findings.find((f) => f.finding === 'Quantity inventory changed').original, /\$12 million/u);
  assert.match(findings.find((f) => f.finding === 'Quantity inventory changed').edited, /\$12 billion/u);
});

test('keeps deliberate metaphors, technical terms and compressed voice unflagged', () => {
  const text = "Alex is a director and a producer. She’s the beating heart of the theatre.\n\nPick a show. Tell me which night suits you.\n\nI won't reserve a seat without your reply.";
  assert.deepEqual(compare(text, text, ['director and a producer']), []);
});

test('moving paragraphs does not report changed content', () => {
  const a = 'Alex could lead 10 people.\n\nVisit https://example.com.\n\n“Keep this exact.”';
  const b = '“Keep this exact.”\n\nAlex could lead 10 people.\n\nVisit https://example.com.';
  assert.deepEqual(content(a, b), []);
});

test('counts repeated values, so deleting one of two quantities is visible', () => {
  assert.ok(has(content('Team A: 10. Team B: 10.', 'Team A: 10.'), 'Quantity inventory changed'));
});

test('reports all candidate lines when a repeated value changes count', () => {
  const [finding] = content('We earned 10%.\nThey earned 10%.', 'We earned 11%.\nThey earned 10%.');
  assert.equal(finding.original, 'L1, L2: 10% (2 here, 1 in other draft)');
  assert.equal(finding.edited, 'L1: 11%');
});

test('flags a changed growth multiple, including its unit', () => {
  for (const suffix of ['x', 'X', '×']) {
    const [finding] = content('Sales grew 2' + suffix, 'Sales grew 9' + suffix);
    assert.equal(finding.original, 'L1: 2' + suffix);
    assert.equal(finding.edited, 'L1: 9' + suffix);
  }
  assert.ok(has(content('Growth was 2.5x', 'Growth was 2.5'), 'Quantity inventory changed'));
});

test('keeps leading decimals and signs on quantities and multiples', () => {
  for (const [before, after] of [
    ['.5x', '5x'], ['.5%', '5%'], ['−2.5%', '2.5%'], ['-£2.5m', '£2.5m'], ['£-2.5m', '£2.5m']
  ]) {
    const [finding] = content('Change ' + before, 'Change ' + after);
    assert.equal(finding.original, 'L1: ' + before);
    assert.equal(finding.edited, 'L1: ' + after);
  }
});

test('keeps identifiers and dimensions out of the multiple check', () => {
  assert.deepEqual(content('Use v2x on a 640x480 display', 'Use v9x on a 320x240 display'), []);
});

test('preserves currency symbols, including a changed or dropped unit', () => {
  for (const unit of ['¥', '']) {
    const [finding] = content('₳45.5 million', unit + '45.5 million');
    assert.equal(finding.original, 'L1: ₳45.5 million');
    assert.equal(finding.edited, 'L1: ' + unit + '45.5 million');
  }
});

test('bold list numbers are formatting and won’t is not a win', () => {
  assert.deepEqual(content('1. **First**', '**1. First**'), []);
  assert.deepEqual(content('We won’t go.', 'We go.').map(f => f.finding), ['Negation inventory changed']);
});

test('a hyphenated description is distinct from an action', () => {
  assert.deepEqual(content('A research-led team.', 'A technical team.'), []);
  assert.ok(has(content('They led a team.', 'They joined a team.'), 'Ownership inventory changed'));
});

test('a number moved to another claim is an acknowledged inventory blind spot', () => {
  assert.deepEqual(content('Team A: 10. Team B: 20.', 'Team A: 20. Team B: 10.'), []);
});

test('ignores code, blockquotes, YAML and list numbering', () => {
  const a = '---\nversion: 20\n---\n> $12 million could work.\n\n```js\nconst amount = 10;\n```\n\n`could`\n\n    25\n\n1. First\n2. Second';
  const b = '---\nversion: 30\n---\n> $12 billion will work.\n\n```js\nconst amount = 40;\n```\n\n`will`\n\n    75\n\n7. First\n8. Second';
  assert.deepEqual(compare(a, b), []);
});

test('handles long fences containing shorter fences and keeps line locations', () => {
  const a = '````md\n```\n20 could\n```\n````\n\nLet that sink in.';
  const findings = compare(a, a);
  assert.equal(findings.length, 1);
  assert.match(findings[0].edited, /^L7:/u);
});

test('quotes are checked as content without style edits inside quotations', () => {
  assert.deepEqual(patterns('“Let that sink in.”\n"Let’s dive into the subject."'), []);
  assert.ok(has(content('She said "Keep 10."', 'She said "Keep 20."'), 'Quotation inventory changed'));
});

test('stock words alone do not trigger edits and legitimate contrasts remain review prompts', () => {
  assert.deepEqual(patterns('This is a robust and enduring technical approach.'), []);
  const findings = patterns('It is not only a change in wording but a change in responsibility.');
  assert.ok(has(findings, 'Contrast formula'));
  assert.match(findings[0].review, /Keep a real distinction/u);
});

test('separates existing patterns from newly introduced wording', () => {
  const findings = compare('Let that sink in.', 'Background.\n\nLet that sink in.\n\nLet’s dive into the result.');
  const retained = findings.find((f) => f.finding === 'Stock closing line');
  assert.equal(retained.change, 'Existing pattern');
  assert.match(retained.original, /^L1:/u);
  assert.match(retained.edited, /^L3:/u);
  assert.equal(findings.find((f) => f.finding === 'Stock introduction').change, 'New pattern');
});

test('flags a reversed follow-up promise even when modal counts are unchanged', () => {
  const findings = content('I will not follow up if you do not reply.', 'I will follow up if you do not reply.');
  assert.ok(has(findings, 'Negation inventory changed'));
  assert.ok(!has(findings, 'Certainty inventory changed'));
});

test('flags responsibility softened into assistance, without deciding which claim is true', () => {
  const findings = content('I led the campaign.', 'I helped lead the campaign.');
  assert.ok(has(findings, 'Ownership inventory changed'));
  assert.match(findings.find((f) => f.finding === 'Ownership inventory changed').review, /evidenced responsibility/u);
});

test('flags proposed work promoted to delivery or approval', () => {
  const findings = content('The proposed draft is pending review.', 'The approved draft was sent.');
  assert.ok(has(findings, 'Status inventory changed'));
});

test('does not report ownership or status changes for capitalisation alone', () => {
  assert.deepEqual(content('Built. Proposed.', 'built. proposed.'), []);
});

test('spots repeated sentences, openings and bold labels', () => {
  assert.ok(has(patterns('This is a complete sentence with a purpose.\nThis is a complete sentence with a purpose.'), 'Repeated sentence'));
  assert.ok(has(patterns('We need to check the source. We need to read the draft. We need to keep the evidence.'), 'Repeated sentence opening'));
  assert.ok(has(patterns('- **One:** First\n- **Two:** Second\n- **Three:** Third'), 'Repeated bold list labels'));
});

test('does not count numbers or modal substrings within URLs', () => {
  const changed = content('https://example.com/2026/may', 'https://example.com/2027/will');
  assert.deepEqual(changed.map((f) => f.finding), ['Url inventory changed']);
});

test('normalises trailing URL punctuation and Markdown wrapper parentheses', () => {
  assert.deepEqual(content('[link](https://example.com/path).', 'https://example.com/path'), []);
  assert.deepEqual(content('https://example.com/a_(b)', '[link](https://example.com/a_(b))'), []);
});

test('handles currencies, percentages, decimals, dates and Unicode line locations', () => {
  const findings = content('你好\n£50,000; €2.5 million; 25%; 2026-12-12', '你好\n£60,000; €3.5 million; 30%; 2026-12-13');
  const finding = findings.find((f) => f.finding === 'Quantity inventory changed');
  for (const value of ['£50,000', '€2.5 million', '25%']) assert.ok(finding.original.includes(value), value);
  assert.match(finding.original, /L2:/u);
});

test('rejects an absent or empty protected phrase rather than silently skipping it', () => {
  assert.throws(() => compare('Alex', 'Alex', ['Taylor']), /not found/u);
  assert.throws(() => compare('Alex', 'Alex', ['']), /empty/u);
});

test('a longer name does not accidentally satisfy a protected name', () => {
  assert.ok(has(content('Alex Chen wrote this.', 'Alex Chenn wrote this.', ['Alex Chen']), 'Protected text count changed'));
  assert.throws(() => compare('Joanne wrote this.', 'Joanne wrote this.', ['Ann']), /not found/u);
});

test('escapes table source content and chooses a safe diff fence', () => {
  const findings = [{ finding: '<script>|**name**', original: 'a|b', edited: '[run](url)\nnext', review: '`test`' }];
  const result = report(findings, '+````\n+<script>text</script>', 'a.md', 'b.md');
  assert.match(result, /&lt;script&gt;&#124;/u);
  assert.match(result, /&#91;run&#93;/u);
  assert.match(result, /`````diff/u);
  assert.match(result, /next/u);
});

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'editorial-check-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const original = path.join(dir, 'original.md'), edited = path.join(dir, 'edited.md');
  fs.writeFileSync(original, '\uFEFFAlex could raise $12 million.\r\n');
  fs.writeFileSync(edited, 'Alex will raise $12 billion.\n');
  const run = (...args) => spawnSync(process.execPath, [script, original, edited, ...args], { encoding: 'utf8', windowsHide: true });
  return { dir, original, edited, run };
}

test('CLI saves a table and full diff while preserving input bytes', (t) => {
  const f = fixture(t), oldBytes = fs.readFileSync(f.original), newBytes = fs.readFileSync(f.edited);
  const out = path.join(f.dir, 'reports', 'review.md');
  const result = f.run('--protect', 'Alex', '--out', out);
  assert.equal(result.status, 0, result.stderr);
  assert.match(fs.readFileSync(out, 'utf8'), /\| Finding \|/u);
  assert.ok(fs.readFileSync(out, 'utf8').includes(createHash('sha256').update(oldBytes).digest('hex')));
  assert.ok(fs.readFileSync(out, 'utf8').includes(createHash('sha256').update(newBytes).digest('hex')));
  assert.match(fs.readFileSync(out, 'utf8'), /Not checked by this tool/u);
  assert.match(fs.readFileSync(out.replace(/\.md$/u, '.diff'), 'utf8'), /\+Alex will raise/u);
  assert.deepEqual(fs.readFileSync(f.original), oldBytes);
  assert.deepEqual(fs.readFileSync(f.edited), newBytes);
});

test('CLI rejects output aliases to either input, including hard links', (t) => {
  const f = fixture(t), before = fs.readFileSync(f.original);
  assert.equal(f.run('--out', f.original).status, 2);
  const alias = path.join(f.dir, 'alias.md');
  fs.linkSync(f.original, alias);
  assert.equal(f.run('--out', alias).status, 2);
  const reportPath = path.join(f.dir, 'review.md');
  fs.linkSync(f.edited, path.join(f.dir, 'review.diff'));
  assert.equal(f.run('--out', reportPath).status, 2);
  assert.deepEqual(fs.readFileSync(f.original), before);
});

test('CLI keeps trailing Markdown spaces in both diffs and omits local directories', (t) => {
  const f = fixture(t);
  fs.writeFileSync(f.original, 'A\n');
  fs.writeFileSync(f.edited, 'A  \n');
  const out = path.join(f.dir, 'review.md');
  const result = f.run('--out', out);
  assert.equal(result.status, 0, result.stderr);
  const diff = fs.readFileSync(path.join(f.dir, 'review.diff'), 'utf8');
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(diff.endsWith('+A  \n'));
  assert.ok(markdown.includes(diff));
  assert.ok(!markdown.includes(path.basename(f.dir)));
});

test('CLI refuses two output names pointing to the same file before writing', (t) => {
  const f = fixture(t);
  const out = path.join(f.dir, 'review.md');
  fs.writeFileSync(out, 'prior report');
  fs.linkSync(out, path.join(f.dir, 'review.diff'));
  assert.equal(f.run('--out', out).status, 2);
  assert.equal(fs.readFileSync(out, 'utf8'), 'prior report');
});

test('CLI inspects a single draft without stripping a second BOM or editing the file', (t) => {
  const f = fixture(t);
  const input = '\ufeff\ufeffO\u200bODA\r\n👩\u200d💻';
  fs.writeFileSync(f.original, input);
  const result = spawnSync(process.execPath, [script, f.original, f.original], { encoding: 'utf8', windowsHide: true });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /U\+FEFF embedded BOM.*L1:1/u);
  assert.match(result.stdout, /U\+200B zero-width space.*L1:3/u);
  assert.match(result.stdout, /U\+200D zero-width joiner.*L2:2/u);
  assert.equal(fs.readFileSync(f.original, 'utf8'), input);
});

test('CLI exposes input failures and prints explicit limits for an empty report', (t) => {
  const f = fixture(t);
  assert.equal(f.run('--protect').status, 2);
  assert.equal(f.run('--unknown').status, 2);
  fs.writeFileSync(f.edited, Buffer.from([0xff, 0xfe, 0x41]));
  assert.equal(f.run().status, 2);
  fs.writeFileSync(f.original, 'An ordinary sentence.');
  fs.writeFileSync(f.edited, 'An ordinary sentence.');
  const result = f.run();
  assert.equal(result.status, 0);
  assert.match(result.stdout, /does not verify meaning/u);
  assert.match(result.stdout, /No textual differences/u);
});
