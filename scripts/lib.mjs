// Shared helpers for build.mjs and validate.mjs. No dependencies.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const IDEAS_DIR = join(ROOT, 'ideas');
export const RAW_BASE = 'https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main';
export const BLOB_BASE = 'https://github.com/ntroccoli/karpathy-ideas/blob/main';

// Theme slugs and descriptions. Keep in sync with the table in AGENTS.md.
export const THEMES = {
  'agentic-coding': 'Coding with agents: workflows, IDEs, review, vibe coding vs agentic engineering.',
  'verification': 'Success criteria, tests, verifiability, eval loops, autoresearch.',
  'context-and-prompting': 'Context engineering, prompting, stating scope, giving intent.',
  'output-and-reading': 'Output formats, simplified English, HTML, diagrams, reading with LLMs.',
  'knowledge-management': 'Personal wikis, notes, compiling knowledge with LLMs.',
  'agent-native-software': 'Software 3.0, LLM OS, CLIs and docs for agents, products.',
  'llm-psychology': 'Jagged intelligence, ghosts vs animals, sycophancy, how to model LLMs.',
  'security-and-dependencies': 'Supply chain, sandboxing, dependency hygiene.',
  'learning-and-education': 'Learning with LLMs, teaching, skill atrophy.',
  'research-and-training': 'Training, RL, tokenizers, small models, research practice.',
  'ai-progress': 'Views on the field, timelines, society, jobs.',
};

// The three ways to use the collection, in the same words everywhere: build.mjs writes them into
// llms.txt, validate.mjs checks README.md, checklist.md and AGENTS.md for the names.
export const WAYS = [
  ['A one-time check-up', 'The way AI is used in one project, held against his ideas: what your agents are told, what they remember, what they may do, how their work is split and checked, and your own habits with them. Never the code of the product. The agent reads his ideas, asks nothing, and proposes changes, each with the idea it comes from, the place, what it adds and its cost. You choose; nothing changes without your yes, and nothing of ours stays behind.'],
  ['Browse or ask', 'Read the ideas by theme or newest first, or ask what he said about something.'],
  ['A task at hand', '"I am about to do X." The agent picks the few ideas that fit, shows what each one changes in your plan, brief or prompt, and writes it there after your yes. When nothing fits, it says "none fits".'],
];

// A "## <heading>" section of a skill file, without its heading. The skills hold the steps of each
// way; llms.txt repeats them for agents without the plugin.
export function skillSection(skill, heading) {
  const text = readFileSync(join(ROOT, 'skills', skill, 'SKILL.md'), 'utf8').replace(/\r\n/g, '\n');
  const parts = text.split(/^## /m).filter(p => p.startsWith(heading + '\n'));
  if (parts.length !== 1) throw new Error(`skills/${skill}/SKILL.md needs one "## ${heading}" section`);
  return parts[0].slice(heading.length).trim();
}

// The line under the title of every idea file: people reach these files without the README.
// It ends with the page's own address: an agent that cites an idea copies it from there and never types it.
export const notice = (body, file) => (/^## Apply\s*$/m.test(body)
  ? '*Unofficial summary in our words; the Apply steps are ours, not his.*'
  : '*Unofficial summary in our words.*') + ` This page: <${BLOB_BASE}/ideas/${file}>`;

export const SOURCES = ['x', 'blog', 'github', 'talk', 'hn'];
export const STATUSES = ['current', 'superseded'];
export const KINDS = ['practice', 'view'];
export const REQUIRED = ['title', 'date', 'source', 'url', 'also', 'themes', 'summary', 'status', 'superseded_by', 'anthropic', 'kind'];

// Parse the simple frontmatter used by idea files: `key: value`, inline lists `[a, b]`.
export function parseIdea(file) {
  const text = readFileSync(join(IDEAS_DIR, file), 'utf8').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return { file, error: 'missing frontmatter', meta: {}, body: text };
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].replace(/\s+#.*$/, '').trim();
    if (v.startsWith('[') && v.endsWith(']')) {
      v = v.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean);
    } else if (v === 'true' || v === 'false') {
      v = v === 'true';
    }
    meta[kv[1]] = v;
  }
  return { file, meta, body: m[2] };
}

export function loadIdeas() {
  return readdirSync(IDEAS_DIR)
    .filter(f => f.endsWith('.md'))
    .map(parseIdea)
    .sort((a, b) => (b.meta.date || '').localeCompare(a.meta.date || '') || a.file.localeCompare(b.file));
}
