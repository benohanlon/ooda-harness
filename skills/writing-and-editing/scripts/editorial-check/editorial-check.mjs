#!/usr/bin/env node
// Local editorial observations. Findings are review prompts, never authorship verdicts.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const URL = /https?:\/\/[^\s<>"“”`]+/gu;
const QUOTE = /“[^”\n]+”|(?<![\p{L}\p{N}])"[^"\n]+"(?![\p{L}\p{N}])/gu;
const NUMBER = /(?<![\p{L}\p{N}_])(?:[+−-](?:\p{Sc}[ \t]*)?|\p{Sc}[ \t]*[+−-]?)?(?:\d+(?:[,.]\d+)*|\.\d+)(?:[ \t]?(?:billion|million|thousand|bn|%|[kmbx×]))?(?![\p{L}\p{N}_])/giu;
const MODAL = /\b(?:can|could|may|might|will|would|must|should)\b/gu;
const NEGATION = /\b(?:not|never|no|cannot|can['’]t|couldn['’]t|won['’]t|wouldn['’]t|shouldn['’]t|mustn['’]t|don['’]t|doesn['’]t|didn['’]t|isn['’]t|aren['’]t|wasn['’]t|weren['’]t|hasn['’]t|haven['’]t|hadn['’]t)\b/giu;
const OWNERSHIP = /\b(?:built|build(?:s|ing)?|led|lead(?:s|ing)?|launched|launching|took|take|taking|negotiated|negotiating|advised|advising|help(?:s|ed|ing)?|support(?:s|ed|ing)?|assist(?:s|ed|ing)?|contribut(?:e|es|ed|ing)|secured|securing|won|winning)\b/giu;
const STATUS = /\b(?:draft|proposed|approved|submitted|sent|delivered|replied|verified|installed|deployed|published|completed|pending)\b/giu;
const blank = (s) => s.replace(/[^\r\n]/gu, ' ');
const normal = (s) => s.replace(/\r\n?/gu, '\n').replace(/^\uFEFF/u, '');
// Each scan visits matches in order. Avoid splitting the full prefix for every match.
function lineCounter(text) {
  let line = 1, next = text.indexOf('\n');
  return (offset) => {
    while (next !== -1 && next < offset) {
      line++;
      next = text.indexOf('\n', next + 1);
    }
    return line;
  };
}

// Mask rather than delete: findings keep the original line numbers.
export function prose(text) {
  let result = normal(text);
  result = result.replace(/^---\n[\s\S]*?\n(?:---|\.\.\.)\s*(?:\n|$)/u, blank);
  let fence = null;
  result = result.split('\n').map((line) => {
    if (fence) {
      const close = line.match(/^ {0,3}(`{3,}|~{3,})\s*$/u);
      if (close && close[1][0] === fence[0] && close[1].length >= fence.length) fence = null;
      return blank(line);
    }
    const start = line.match(/^ {0,3}(`{3,}|~{3,})/u);
    if (start) { fence = start[1]; return blank(line); }
    if (/^(?: {4}|\t| {0,3}>)/u.test(line)) return blank(line);
    return line.replace(/(`+)[^`\n]*?\1/gu, blank);
  }).join('\n');
  return result;
}

function matches(text, regex) {
  const lineAt = lineCounter(text);
  return Array.from(text.matchAll(new RegExp(regex.source, regex.flags)), (m) => ({
    value: m[0], line: lineAt(m.index),
  }));
}

function inventory(text) {
  const p = prose(text);
  const withoutURLs = p.replace(URL, blank);
  // Numbered-list markers are formatting rather than quantities.
  const quantities = withoutURLs.replace(/^[ \t]*(?:\*\*)?\d+[.)](?=[ \t])/gmu, blank);
  const wording = withoutURLs.replace(QUOTE, blank);
  const words = (regex, source = wording) => matches(source, regex).map((m) => ({ ...m, key: m.value.toLowerCase() }));
  return {
    quantity: matches(quantities, NUMBER),
    url: matches(p, URL).map((m) => ({ ...m, value: m.value.replace(/[.,;:!?]+$/u, '').replace(/\)+$/u, (s) => {
      const opens = (m.value.match(/\(/gu) || []).length;
      const closes = (m.value.match(/\)/gu) || []).length;
      return s.slice(0, Math.max(0, s.length - Math.max(0, closes - opens)));
    }) })),
    quotation: matches(p, QUOTE),
    certainty: matches(wording, MODAL),
    negation: words(NEGATION),
    ownership: words(OWNERSHIP, wording.replace(/\bwon['’]t\b|(?<=\p{L}[-‑])led\b/giu, blank)),
    status: words(STATUS),
  };
}

function difference(left, right) {
  const counts = new Map();
  for (const item of right) { const key = item.key ?? item.value; counts.set(key, (counts.get(key) || 0) + 1); }
  const groups = new Map();
  for (const item of left) {
    const key = item.key ?? item.value;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  const changes = [];
  for (const [key, items] of groups) {
    const otherCount = counts.get(key) || 0;
    if (items.length <= otherCount) continue;
    if (items.length === 1) changes.push(items[0]);
    else {
      // The inventory can't tell which of several identical occurrences changed.
      const lines = [...new Set(items.map((item) => item.line))].join(', L');
      changes.push({ line: lines, value: items[0].value + ' (' + items.length + ' here, ' + otherCount + ' in other draft)' });
    }
  }
  return changes;
}

const show = (items) => items.map((m) => `L${m.line}: ${m.value}`).join('; ') || '—';

// Inspect unmasked text. A joiner in a word, emoji or quotation can be intentional.
const FORMAT_NAMES = new Map([
  [0x00a0, 'no-break space'], [0x00ad, 'soft hyphen'], [0x200b, 'zero-width space'],
  [0x200c, 'zero-width non-joiner'], [0x200d, 'zero-width joiner'],
  [0x202f, 'narrow no-break space'], [0x2060, 'word joiner'], [0xfeff, 'embedded BOM'],
]);

function formatLocations(text) {
  const map = new Map();
  let line = 1, column = 0;
  for (const ch of normal(text)) {
    if (ch === '\n') { line++; column = 0; continue; }
    column++;
    if (!/[\p{Cf}\u00a0\u202f]/u.test(ch)) continue;
    const code = ch.codePointAt(0);
    if (!map.has(code)) map.set(code, { count: 0, locations: [] });
    const entry = map.get(code);
    entry.count++;
    if (entry.locations.length < 12) entry.locations.push('L' + line + ':' + column);
  }
  return map;
}

function formatFindings(original, edited) {
  const before = formatLocations(original), after = formatLocations(edited);
  const describe = (e) => e ? e.locations.join(', ') +
    (e.count > e.locations.length ? ' (' + e.count + ' total)' : '') : '—';
  return [...new Set([...before.keys(), ...after.keys()])].map((code) => ({
    kind: 'integrity',
    finding: 'U+' + code.toString(16).toUpperCase().padStart(4, '0') + ' ' +
      (FORMAT_NAMES.get(code) || (/\p{Bidi_Control}/u.test(String.fromCodePoint(code))
        ? 'bidirectional control' : 'format character')),
    change: before.has(code) ? (after.has(code) ? 'In both drafts' : 'Original only') : 'Edited only',
    original: describe(before.get(code)), edited: describe(after.get(code)),
    review: 'Check line and code point column. Preserve intentional language, layout and emoji.',
  }));
}

export function compare(original, edited, protectedText = []) {
  const findings = formatFindings(original, edited);
  const before = inventory(original);
  const after = inventory(edited);
  const explanations = {
    quantity: 'Check changed quantities against the source. Formatting changes may be intentional.',
    url: 'Confirm that the destination was intentionally added, removed or changed.',
    quotation: 'Check the exact quoted wording against its source.',
    certainty: 'Check whether the strength, permission or obligation changed. Counts cannot establish meaning.',
    negation: 'Check whether a promise, restriction or claim was reversed. A word count cannot establish its scope.',
    ownership: 'Check who did what. A modesty edit must not change the evidenced responsibility.',
    status: 'Check the source state: draft, approved, sent and verified are different claims.',
  };
  for (const category of Object.keys(before)) {
    const removed = difference(before[category], after[category]);
    const added = difference(after[category], before[category]);
    if (removed.length || added.length) findings.push({
      kind: 'content', change: 'Changed inventory', finding: `${category[0].toUpperCase() + category.slice(1)} inventory changed`,
      original: show(removed), edited: show(added), review: explanations[category],
    });
  }
  for (const value of new Set(protectedText)) {
    if (!value.trim()) throw new Error('Protected text must not be empty.');
    const word = /[\p{L}\p{M}\p{N}_]/u;
    const first = Array.from(value)[0], last = Array.from(value).at(-1);
    const occurrence = (text) => {
      const result = [];
      let pos = 0;
      const clean = prose(text);
      const lineAt = lineCounter(clean);
      while ((pos = clean.indexOf(value, pos)) >= 0) {
        const preceding = Array.from(clean.slice(Math.max(0, pos - 2), pos)).at(-1) || '';
        const following = Array.from(clean.slice(pos + value.length, pos + value.length + 2))[0] || '';
        if (!(word.test(first) && word.test(preceding)) && !(word.test(last) && word.test(following))) {
          result.push({ value, line: lineAt(pos) });
        }
        pos += value.length;
      }
      return result;
    };
    const old = occurrence(original), current = occurrence(edited);
    if (!old.length) throw new Error(`Protected text not found in original prose: ${value}`);
    if (old.length !== current.length) findings.push({
      kind: 'content', change: 'Changed inventory', finding: 'Protected text count changed', original: show(old), edited: show(current),
      review: 'Check the supplied name or phrase. Matching is exact and case-sensitive.',
    });
  }
  const signature = (f) => `${f.finding}:${f.edited.replace(/\bL\d+:/gu, '').trim()}`;
  const previous = new Map();
  for (const f of patterns(original)) {
    const key = signature(f);
    if (!previous.has(key)) previous.set(key, []);
    previous.get(key).push(f);
  }
  const style = patterns(edited).map((f) => {
    const prior = previous.get(signature(f))?.shift();
    return prior ? { ...f, original: prior.edited, change: 'Existing pattern' }
      : { ...f, change: 'New pattern' };
  });
  return [...findings, ...style];
}

export function patterns(text) {
  const p = prose(text).replace(QUOTE, blank).replace(URL, blank);
  const findings = [];
  const add = (name, value, line, review) => findings.push({
    kind: 'style', finding: name, original: '—', edited: `L${line}: ${value}`, review,
  });
  const rules = [
    ['Stock introduction', /^(?:[ \t]*(?:[-*+]\s+|#{1,6}\s+))?[ \t]*(?:let['’]s (?:delve into|dive into|explore|break (?:this|it) down)|without further ado|here['’]s what you need to know)\b[^\n]*/gimu,
      'Does this introduction add information? Consider starting with the subject.'],
    ['Stock closing line', /^[ \t]*(?:let that sink in|read that again|that is the real win|that distinction matters)[.!]?[ \t]*$/gimu,
      'Check whether this line adds a consequence or merely repeats the preceding point.'],
    ['Contrast formula', /\b(?:not (?:just|only|merely)\b[^.!?\n]{1,180}\bbut\b|it['’]s not\b[^.!?\n]{1,180}\bit['’]s\b)[^.!?\n]*/giu,
      'Keep a real distinction or correction. Remove an invented alternative only if meaning survives.'],
  ];
  for (const [name, regex, review] of rules) {
    for (const m of matches(p, regex)) add(name, m.value.trim(), m.line, review);
  }
  const seen = new Map();
  const sentenceLine = lineCounter(p);
  for (const m of p.matchAll(/[^.!?\n]+[.!?]+|[^.!?\n]+/gu)) {
    if (!/[.!?]$/u.test(m[0]) || !/^[ \t\n]?$/.test(p.charAt(m.index + m[0].length))) continue;
    const sentence = m[0].trim();
    if ((sentence.match(/[\p{L}\p{N}’']+/gu) || []).length < 6) continue;
    const key = sentence.toLowerCase().replace(/\s+/gu, ' ');
    const offset = m.index + m[0].indexOf(sentence);
    if (seen.has(key)) add('Repeated sentence', sentence, sentenceLine(offset),
      `Also appears at L${seen.get(key)}. Keep purposeful repetition.`);
    else seen.set(key, sentenceLine(offset));
  }
  const openingLine = lineCounter(p);
  const sentences = Array.from(p.matchAll(/[^.!?\n]+(?:[.!?]+|$)/gmu)).map((m) => {
    const words = m[0].toLowerCase().match(/[\p{L}\p{N}’']+/gu) || [];
    return { key: words.length >= 5 ? words.slice(0, 3).join(' ') : '', line: openingLine(m.index) };
  });
  let streak = 0;
  for (let i = 0; i < sentences.length; i++) {
    streak = sentences[i].key && sentences[i].key === sentences[i - 1]?.key ? streak + 1 : 1;
    if (streak === 3) add('Repeated sentence opening', sentences[i].key, sentences[i].line,
      'Three consecutive sentences share this opening. Keep deliberate rhythm or necessary terminology.');
  }
  const labels = matches(p, /^[ \t]*(?:[-*+]|\d+[.)])\s+\*\*[^*\n]+\*\*[: ]/gmu);
  if (labels.length >= 3) findings.push({
    kind: 'style', finding: 'Repeated bold list labels', original: '—', edited: show(labels.map((m) => ({ ...m, value: m.value.trim() }))),
    review: 'Check whether the labels help comparison or only decorate the list.',
  });
  return findings;
}

function cell(value) {
  // Render source text as inert HTML text inside the Markdown table.
  return value.replace(/&/gu, '&amp;').replace(/</gu, '&lt;').replace(/>/gu, '&gt;')
    .replace(/\|/gu, '&#124;').replace(/`/gu, '&#96;').replace(/\*/gu, '&#42;')
    .replace(/_/gu, '&#95;').replace(/\[/gu, '&#91;').replace(/\]/gu, '&#93;')
    .replace(/\r?\n/gu, '<br>');
}

export function report(findings, diff, originalName, editedName, fingerprints) {
  const lines = [
    '# Editorial check', '', `Original: ${cell(originalName)}`, '', `Edited: ${cell(editedName)}`, '',
    ...(fingerprints ? [`Input SHA-256: original ${fingerprints.original}; edited ${fingerprints.edited}.`, ''] : []),
    `${findings.length} observation(s). Automated observations only; no editorial approval or authorship verdict.`, '',
    '| Finding | Change | Original (removed/count changed) | Edited (added/current) | Review needed |',
    '| --- | --- | --- | --- | --- |',
    ...findings.map((f) => `| ${[f.finding, f.change || 'Observation', f.original, f.edited, f.review].map(cell).join(' | ')} |`),
  ];
  if (!findings.length) lines.push('| No configured checks triggered | — | — | — | This does not verify meaning, evidence or voice. |');
  lines.push('', 'Existing patterns were already present in the original. Preserve accepted choices unless the current brief or a material defect justifies changing them.',
    '', 'Content checks compare document-wide counts. Repeated values show all candidate lines. Consult the diff to locate the change. Reordering alone does not trigger these checks.',
    '', '## Review coverage', '',
    '| Area | What this run establishes |', '| --- | --- |',
    '| Text integrity | Scanned both complete texts for Unicode format characters and selected spaces. No authorship, metadata or statistical watermark check. |',
    '| Selected wording and content inventories | Scanned as listed above. Code, blockquotes and YAML front matter are excluded. Direct double-quoted passages are compared as quoted wording and excluded from style checks. Names and phrases require --protect. |',
    '| Original brief, recipient and relevant resources/instructions | Not checked by this tool. Use the current task and the sources selected through Writing and Editing. A source listing or retrieval does not prove application. |',
    '| Argument, causality, attribution, metric scope, voice and genre | Not assessed. Read the whole draft in context and use the relevant specialist guidance. A pattern match alone does not justify an edit. |',
    '| Source truth and delivery state | Not verified. Check the underlying evidence and actual saved or delivered artifact where required. |', '', '## Diff', '');
  let longestFence = 2;
  for (const match of diff.matchAll(/`+/gu)) longestFence = Math.max(longestFence, match[0].length);
  const fence = '`'.repeat(longestFence + 1);
  lines.push(`${fence}diff`, diff.replace(/\n$/u, '') || '(No textual differences.)', fence, '');
  return lines.join('\n');
}

const HELP = `Usage: node editorial-check.mjs ORIGINAL EDITED [--protect "exact name or phrase"] [--out REPORT.md]

Reads UTF-8 text/Markdown. Prints a table and full diff, or writes REPORT.md and REPORT.diff.
Requires Node.js 20+ and Git on PATH. No packages, model calls or network access.
Findings exit 0; invalid arguments, unreadable inputs or a failed diff exit 2.
--protect may be repeated. Original and edited files are never written.
`;

function sameFile(a, b) {
  if (path.resolve(a).toLowerCase() === path.resolve(b).toLowerCase()) return true;
  if (!fs.existsSync(a) || !fs.existsSync(b)) return false;
  if (fs.realpathSync(a) === fs.realpathSync(b)) return true;
  const sa = fs.statSync(a), sb = fs.statSync(b);
  return sa.ino !== 0 && sa.dev === sb.dev && sa.ino === sb.ino;
}

// Compare the exact bytes we fingerprinted. Neutral filenames keep workstation
// paths out of both reports, even when the caller supplied absolute paths.
function snapshotDiff(original, edited) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'editorial-diff-'));
  try {
    fs.writeFileSync(path.join(dir, 'original.md'), original, { mode: 0o600 });
    fs.writeFileSync(path.join(dir, 'edited.md'), edited, { mode: 0o600 });
    const result = spawnSync('git', ['--no-pager', '-c', 'core.autocrlf=false', 'diff', '--no-index',
      '--no-ext-diff', '--no-textconv', '--no-color', '--text', '--', 'original.md', 'edited.md'],
      { cwd: dir, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024, windowsHide: true });
    if (result.error || ![0, 1].includes(result.status)) throw new Error(`Cannot produce diff: ${result.error?.message || result.stderr}`);
    return result.stdout;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export function main(args) {
  if (args.includes('--help') || args.includes('-h')) { process.stdout.write(HELP); return; }
  const positional = [], protectedText = [];
  let out;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--protect' || args[i] === '--out') {
      const flag = args[i], value = args[++i];
      if (!value || value.startsWith('--')) throw new Error(`Missing value for ${flag}`);
      if (flag === '--protect') protectedText.push(value);
      else if (out) throw new Error('--out may only be supplied once.');
      else out = value;
    } else if (args[i].startsWith('-')) throw new Error(`Unknown option: ${args[i]}`);
    else positional.push(args[i]);
  }
  if (positional.length !== 2) throw new Error(HELP);
  const [originalPath, editedPath] = positional.map((p) => path.resolve(p));
  const read = (p) => {
    if (fs.statSync(p).size > 2 * 1024 * 1024) throw new Error('Inputs must be at most 2 MiB each.');
    const bytes = fs.readFileSync(p);
    if (bytes.includes(0)) throw new Error('Inputs must be UTF-8 text, not binary files.');
    // Leave signature handling to normal() so a second U+FEFF stays visible.
    return { bytes, text: new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes), sha256: createHash('sha256').update(bytes).digest('hex') };
  };
  const original = read(originalPath), edited = read(editedPath);
  const findings = compare(original.text, edited.text, protectedText);
  const diff = snapshotDiff(original.bytes, edited.bytes);
  const markdown = report(findings, diff, path.basename(originalPath), path.basename(editedPath), { original: original.sha256, edited: edited.sha256 });
  if (!out) { process.stdout.write(markdown); return; }
  const target = path.resolve(out);
  if (path.extname(target).toLowerCase() !== '.md') throw new Error('--out must end in .md');
  const diffTarget = target.slice(0, -3) + '.diff';
  if (sameFile(target, diffTarget)) throw new Error('Report and diff must be separate files.');
  for (const output of [target, diffTarget]) {
    const info = fs.lstatSync(output, { throwIfNoEntry: false });
    if (info && !info.isFile()) throw new Error('Output must be a regular file.');
    if ([originalPath, editedPath].some((p) => sameFile(output, p))) throw new Error('An output would overwrite an input file. Choose a different report path.');
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(diffTarget, diff, 'utf8');
  fs.writeFileSync(target, markdown, 'utf8');
  process.stdout.write(`Saved ${findings.length} observation(s) to ${target}\nDiff: ${diffTarget}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); }
  catch (error) { process.stderr.write(`Editorial check: ${error.message}\n`); process.exitCode = 2; }
}
