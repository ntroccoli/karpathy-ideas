// Validate every idea file and the example field report, then check that generated files are up to date.
// Usage: node scripts/validate.mjs
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { IDEAS_DIR, RAW_BASE, THEMES, WAYS, SOURCES, STATUSES, KINDS, REQUIRED, fileSection, loadIdeas, notice, promptBlock } from './lib.mjs';

const errors = [];
const ideas = loadIdeas();
const files = new Set(ideas.map(i => i.file));
const err = (file, msg) => errors.push(`${file}: ${msg}`);

for (const { file, meta, body, error } of ideas) {
  if (error) { err(file, error); continue; }
  for (const k of REQUIRED) if (!(k in meta)) err(file, `missing key "${k}"`);

  if (!/^\d{4}-\d{2}-\d{2}-[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(file)) err(file, 'file name must be YYYY-MM-DD-slug.md');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date || '') || isNaN(Date.parse(meta.date))) err(file, 'date must be YYYY-MM-DD');
  else if (!file.startsWith(meta.date)) err(file, 'file name must start with the date');

  if (!SOURCES.includes(meta.source)) err(file, `source must be one of ${SOURCES.join(', ')}`);
  if (!/^https:\/\/\S+$/.test(meta.url || '')) err(file, 'url must be an https URL');
  // An X status id encodes its UTC time: the url's post must be from `date`, within one day (time zones).
  const xid = meta.source === 'x' && /\/status\/(\d+)/.exec(meta.url || '')?.[1];
  if (xid && !isNaN(Date.parse(meta.date))) {
    const day = new Date(Number((BigInt(xid) >> 22n) + 1288834974657n)).toISOString().slice(0, 10);
    if (Math.abs(Date.parse(day) - Date.parse(meta.date)) > 86400000) err(file, `url post is from ${day}, not ${meta.date}`);
  }
  if (!Array.isArray(meta.also)) err(file, 'also must be a list, e.g. []');
  else for (const u of meta.also) if (!/^https:\/\/\S+$/.test(u)) err(file, `also: bad URL ${u}`);

  if (!Array.isArray(meta.themes) || meta.themes.length < 1 || meta.themes.length > 3) err(file, 'themes: 1 to 3 slugs');
  else for (const t of meta.themes) if (!THEMES[t]) err(file, `unknown theme "${t}"`);

  if (!meta.summary || meta.summary.length > 160) err(file, 'summary: one sentence, at most 160 characters');
  if (!STATUSES.includes(meta.status)) err(file, `status must be ${STATUSES.join(' or ')}`);
  if (meta.status === 'superseded') {
    if (!meta.superseded_by) err(file, 'superseded needs superseded_by');
    else if (!files.has(meta.superseded_by)) err(file, `superseded_by "${meta.superseded_by}" not found in ideas/`);
  } else if (meta.superseded_by) err(file, 'superseded_by set but status is current');
  if (typeof meta.anthropic !== 'boolean') err(file, 'anthropic must be true or false');
  else if (meta.anthropic && meta.date < '2026-05-19') err(file, 'anthropic: true only from 2026-05-19');
  if (!KINDS.includes(meta.kind)) err(file, `kind must be ${KINDS.join(' or ')}`);

  // Body: title heading, Apply section (required for practices, optional for views), quote rule.
  if (!new RegExp(`^# ${meta.title?.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'm').test(body)) err(file, 'first heading must equal the title');
  if (!body.trimStart().split('\n').slice(1).join('\n').startsWith(`\n${notice(body)}\n\n`)) err(file, `the line under the title must be: ${notice(body)}`);
  if (meta.kind === 'practice' && !/^## Apply\s*$/m.test(body)) err(file, 'a practice needs a "## Apply" section');
  const quotes = body.split('\n').filter(l => /^>\s*"/.test(l));
  if (quotes.length > 1) err(file, 'at most one quote per file');
  for (const q of quotes) {
    const words = q.replace(/^>\s*"/, '').replace(/"\s*$/, '').trim().split(/\s+/).length;
    if (words > 15) err(file, `quote has ${words} words (max 15)`);
  }
  // Relative links to other ideas must resolve.
  for (const [, target] of body.matchAll(/\]\(([^)#\s]+\.md)\)/g)) {
    if (/^https?:/.test(target)) continue;
    if (!existsSync(join(IDEAS_DIR, target))) err(file, `broken link ${target}`);
  }
}

// The example report in docs/field-reports.md must pass the field-report check, except for its
// own id, which the check rejects on purpose (so nobody posts the example unchanged).
{
  const doc = 'docs/field-reports.md';
  const { readFileSync } = await import('node:fs');
  const { checkBody, EXAMPLE_ID } = await import('./check-report.mjs');
  const text = readFileSync(join(IDEAS_DIR, '..', doc), 'utf8');
  const at = text.indexOf('## Example issue body');
  if (at < 0) err(doc, 'has no "## Example issue body" section');
  else {
    const { report, errors: problems } = checkBody(text.slice(at));
    if (report?.report_id !== EXAMPLE_ID) err(doc, `example report_id must be ${EXAMPLE_ID} (EXAMPLE_ID in scripts/check-report.mjs)`);
    for (const p of problems) {
      if (p.field === 'report_id' && report?.report_id === EXAMPLE_ID) continue;
      err(doc, `example report: ${p.field}: ${p.problem}`);
    }
  }
}

// Every size or count limit in the checklist needs a source (scripts/check-provenance.mjs).
{
  const { readFileSync } = await import('node:fs');
  const { checkProvenance } = await import('./check-provenance.mjs');
  for (const p of checkProvenance(readFileSync(join(IDEAS_DIR, '..', 'checklist.md'), 'utf8'))) err('checklist.md', p);
}

// The ways in: the same names in each file, and every full link to a file of ours leads to one (the
// link checker skips raw.githubusercontent.com, where a renamed idea would go unseen).
{
  const { readFileSync } = await import('node:fs');
  const text = (f) => readFileSync(join(IDEAS_DIR, '..', f), 'utf8');
  for (const f of ['checklist.md', 'AGENTS.md']) {
    const t = text(f).toLowerCase().replace(/\s+/g, ' ');
    for (const [name] of WAYS) if (!t.includes(name.toLowerCase())) err(f, `does not name the way "${name}"`);
  }
  for (const f of ['README.md', 'checklist.md', 'corrections.md', 'llms.txt', 'docs/review.md', 'docs/field-reports.md', 'skills/ideas/SKILL.md', 'skills/review/SKILL.md']) {
    for (const m of text(f).split(RAW_BASE + '/').slice(1)) {
      const target = m.match(/^[\w./-]*/)[0].replace(/\.$/, '');
      if (target && !existsSync(join(IDEAS_DIR, '..', target))) err(f, `links to ${target}, which does not exist`);
    }
  }
}

// The two texts of the check-up are the same words in the README and in the review skill.
for (const n of [1, 2]) {
  const words = (s) => s?.replace(/\s+/g, ' ').trim();
  const readme = words(promptBlock('README.md', `step-${n}`));
  let section = '';
  try { section = fileSection('skills/review/SKILL.md', `Step ${n}`); } catch (e) { err('skills/review/SKILL.md', e.message); continue; }
  const skill = words(section.match(/```text\n([\s\S]*?)\n```/)?.[1]);
  if (!readme) err('README.md', `has no "<!-- prompt: step-${n} -->" text`);
  else if (readme !== skill) err('skills/review/SKILL.md', `step ${n} differs from the text in README.md`);
}

// try.md: every entry leads to a current idea with Apply steps, and no idea stands there twice.
{
  const { readFileSync } = await import('node:fs');
  const seen = new Set();
  for (const [, name, file] of readFileSync(join(IDEAS_DIR, '..', 'try.md'), 'utf8').matchAll(/^-\s+\*\*\[([^\]]+)\]\(([^)]+)\)/gm)) {
    const idea = ideas.find(i => `ideas/${i.file}` === file);
    if (!idea) err('try.md', `"${name}" links to ${file}, which is not an idea file`);
    else if (idea.meta.status !== 'current' || !/^## Apply\s*$/m.test(idea.body)) err('try.md', `"${name}": ${file} must be current and have Apply steps`);
    if (seen.has(file)) err('try.md', `links to ${file} twice`);
    seen.add(file);
  }
  const page = readFileSync(join(IDEAS_DIR, '..', 'try.md'), 'utf8');
  const bullets = page.match(/^[-*+]\s/gm)?.length ?? 0;
  if (bullets !== seen.size) err('try.md', `${bullets} bullets, ${seen.size} entries: each must start with "- **[name](ideas/file.md)"`);
  for (const entry of page.split(/^- /m).slice(1)) {
    const idea = ideas.find(i => entry.includes(`](ideas/${i.file})`));
    if (idea && (idea.meta.anthropic === true) !== entry.includes('*(Anthropic period)*')) err('try.md', `${idea.file}: "*(Anthropic period)*" must stand there only for an idea marked so`);
  }
}

// The README says that the plugin adds nothing to other sessions: that holds while only the user can call the skills.
{
  const { readFileSync } = await import('node:fs');
  for (const s of ['ideas', 'review']) {
    const f = `skills/${s}/SKILL.md`;
    const head = readFileSync(join(IDEAS_DIR, '..', f), 'utf8').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
    if (!/^disable-model-invocation: true$/m.test(head)) err(f, 'needs "disable-model-invocation: true"');
    // A strict YAML parser refuses ": " in an unquoted value, and the line above is lost with it.
    for (const [, key, value] of head.matchAll(/^([\w-]+):[ \t]+(.*)$/gm)) {
      if (!/^["']/.test(value) && /:(\s|$)/.test(value)) err(f, `${key}: an unquoted value must not hold ": "`);
    }
  }
}

// Installed plugins update by the version, so it follows the newest release named in a log.md heading.
{
  const { readFileSync } = await import('node:fs');
  const text = (f) => readFileSync(join(IDEAS_DIR, '..', f), 'utf8');
  const release = text('log.md').match(/^## .*\(release (\d+)\.(\d+)(?:\.(\d+))?\)/m);
  const { version } = JSON.parse(text('.claude-plugin/plugin.json'));
  if (!release) err('log.md', 'no heading names a release, such as "(release 2026.12.1)"');
  else {
    const want = [release[1], release[2], release[3] || '0'].map(Number).join('.');
    if (version !== want) err('.claude-plugin/plugin.json', `version is ${version}, the newest release in log.md is ${want}`);
  }
}

if (errors.length) {
  console.error(`${errors.length} problem(s):\n` + errors.map(e => '  ' + e).join('\n'));
  process.exit(1);
}
console.log(`${ideas.length} idea files valid.`);
try {
  execFileSync(process.execPath, [join(IDEAS_DIR, '..', 'scripts', 'build.mjs'), '--check'], { stdio: 'inherit' });
} catch {
  process.exit(1);
}
