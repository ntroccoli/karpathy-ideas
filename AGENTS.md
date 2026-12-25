# AGENTS.md

Instructions for AI agents that read or maintain this repository. Humans: see `README.md`.

## The first rule

The purpose of this project is to bring Karpathy's ideas into people's projects. Every change and every
test is judged by that first: does his idea reach the person's project? A shorter text, fewer tokens or more
problems found come after it. The aim is not to improve a project in general, but to improve it with his
ideas: what none of his ideas speaks to is not proposed in his name, nor as a fix of ours.

## What this repository is

An unofficial, curated collection of Andrej Karpathy's public ideas about working with LLMs and
AI agents. Each idea is one markdown file in `ideas/`. Each file has a date, a link to the
original source, a summary in our own words, at most one short quote, and practical "Apply"
steps. Not affiliated with or endorsed by Andrej Karpathy.

## Using the collection (for agents)

Three ways, the same in `README.md`, `llms.txt`, `checklist.md` and the skills:

1. **A one-time check-up:** the user wants the way AI is used in their project held against his ideas.
   It never proposes or makes a change to the product's code. Read `check-up.md` in full: it is the procedure. `checklist.md` holds 17 questions for
   whoever asks for all of them, the record's layout and how to count from session logs.
2. **Browse or ask:** follow "Browse or ask" in `skills/ideas/SKILL.md`.
3. **A task at hand:** the user is about to do something. Follow the steps in
   `skills/ideas/SKILL.md`, "A task at hand".

What to know about an idea file:

- `kind` is `practice` (a way of working you can apply) or `view` (his opinion or explanation;
  context, not steps). Theme pages list practices first.
- A `superseded` idea links to the newer view in `superseded_by`; he changed his mind, usually
  because models improved. Prefer `status: current`.
- Ideas with `anthropic: true` are dated after he joined Anthropic (2026-05-19) and concern
  Claude or Anthropic. Weigh them with that in mind.
- Do not reproduce more of his words than the quote in the file. Link to the source instead.
- `llms-full.txt` holds every idea in one file, for tools that cannot browse.

## Idea file format

File name: `ideas/YYYY-MM-DD-short-slug.md` (date of the source, lowercase slug, hyphens). A post's
date may be his local date or the UTC date; do not rename a file for that.

```markdown
---
title: Give agents success criteria, not steps
date: 2026-01-26
source: x
url: https://x.com/karpathy/status/2015883857489522876
also: []
themes: [agentic-coding, verification]
summary: Agents loop well toward a checkable goal; describe the goal and the test, not the steps.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Give agents success criteria, not steps

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-01-26-success-criteria-not-steps.md>

Summary in our own words, 40 to 150 words.

## In his words

> "Don't tell it what to do, give it success criteria and watch it go."
> — Andrej Karpathy, 2026-01-26

## Apply

- Concrete step, prompt or setting a reader can use today.

## Context

- When and why he said it, model era, and links to related ideas: [title](2026-03-07-slug.md).
```

Field rules:

- `source`: one of `x`, `blog`, `github`, `talk`, `hn`. `url`: the primary source, `https://`.
- `also`: other URLs that carry the same idea, as an inline list `[url1, url2]` or `[]`.
- `themes`: one to three slugs from the list below. Do not invent new themes; propose one in an
  issue instead.
- The line under the title stands in every file, exactly as above, and ends with the address of the
  file itself: an agent that cites an idea copies the address from there and never types it. A file
  without Apply steps has "*Unofficial summary in our words.*" before the address. `validate.mjs` checks
  the line, and `llms-full.txt` leaves it out.
- `summary`: one sentence, at most 160 characters. It appears in `index.md`, and a check-up chooses which
  files to open from this line: it must lead to the practice in the file, not only to its topic, and every
  claim in it must stand in the summary part of the file.
- `status`: `current` or `superseded`. When `superseded`, `superseded_by` is the file name of the
  newer idea (without folder), and the newer idea's Context links back.
- `anthropic`: `true` only when the date is 2026-05-19 or later and the idea concerns Claude,
  Anthropic or its products.
- `kind`: `practice` when a reader can change how they work because of it (a technique, workflow,
  prompt pattern, design rule); `view` when it is mainly an opinion, prediction or explanation. A
  practice needs an "Apply" section; a view has one only when its steps are concrete, never as filler.
- Quote: at most one per file, at most 15 words, in the "In his words" section, exact text,
  attributed and dated. The section is optional.

## Themes

| Slug | Covers |
| --- | --- |
| `agentic-coding` | coding with agents, workflows, IDEs, review, vibe coding vs agentic engineering |
| `verification` | success criteria, tests, verifiability, eval loops, autoresearch |
| `context-and-prompting` | context engineering, prompting, stating scope, giving intent |
| `output-and-reading` | output formats, simplified English, HTML, diagrams, reading with LLMs |
| `knowledge-management` | personal wikis, notes, compiling knowledge with LLMs |
| `agent-native-software` | Software 3.0, LLM OS, CLIs and docs for agents, products |
| `llm-psychology` | jagged intelligence, ghosts vs animals, sycophancy, how to model LLMs |
| `security-and-dependencies` | supply chain, sandboxing, dependency hygiene |
| `learning-and-education` | learning with LLMs, teaching, skill atrophy |
| `research-and-training` | training, RL, tokenizers, small models, research practice |
| `ai-progress` | views on the field, timelines, society, jobs |

## Keep Karpathy's ideas and our procedure apart

- Guide, don't impose: the checklist leads a model through his ideas (his idea with the link,
  what it looks like in a project, questions to ask, the trade-offs his ideas name), labels
  anything of ours "Our reading" with its evidence, and leaves every choice to the project's owner.
- Idea files and each checklist item's "His idea", "In a project", "Ask" and "Trade-off / when
  not" parts contain only what traces to Karpathy's sources (an idea's summary, Apply steps or
  Context), except parts marked "Our reading" or "our addition". Every item links its ideas.
- `corrections.md` lists errors in what we told projects to do, with how to recognise and repair
  them; a revisit reads it first. Add an entry whenever a published instruction proves wrong.
  A dated "run the review again" notice for a correction (one line in README, in
  `scripts/build.mjs` for `llms.txt`, and at the top of `corrections.md`) stays for two monthly
  releases, then goes; the entry itself stays, so a later revisit still finds it. The C1 notice
  goes with 2027.01.
- Apply steps are our translation of his idea into practice (README, llms.txt and llms-full.txt
  say so). A step marked "Our reading" or "our addition" goes further than the idea itself.
  When every Apply step does, drop the per-step labels and put one line right under
  `## Apply`: "Our reading: all steps below go further than the idea itself." Files with mixed
  steps keep the per-step labels.
  Each step must follow from that idea; a practice of ours that does not follow from it goes in
  a procedure section, not in an idea file.
- Leave nothing of ours behind: the check-up writes a record only when the user asks for one or the
  project already has one, and both skills run only when the user calls them.
- Our own practices (how to run the check-up, record files, report formats) go only in clearly
  labelled procedure files and sections, such as `check-up.md` and "How to run this checklist", and
  in the skills. Never present them as his ideas.
- The check-up proposes only what an idea of his brings. A report line "He said" holds only what the
  summary part of an idea file says he said; a fault that none of his ideas speaks to gets one line
  and no proposal.

## Writing style

- Plain English, close to ASD-STE100: short sentences, one idea per sentence, active voice,
  common words, no hype. About 80% strict, so it stays readable.
- Our own words. Never copy his sentences except the one quote.
- Facts only from the source. If you infer, say "Our reading:".
- "Apply" is the most useful part: concrete actions, prompts or settings, not advice to "consider".

## Maintaining the collection

1. Add or edit files in `ideas/`.
2. Run `node scripts/build.mjs` to regenerate `index.md`, `themes/`, `llms.txt`, `llms-full.txt`.
   Never edit those generated files by hand.
3. Run `node scripts/validate.mjs` and `npx markdownlint-cli2 "**/*.md"`. Both must pass before
   you commit.
4. Add an entry to `log.md` for each sweep: date, period covered, ideas added and changed. Start
   it with one "**What changed for you:**" line in plain words, for a reader who only applies the
   ideas: what is new, and whether to run the review again.
5. The steps of the three ways live in `skills/`; `build.mjs` copies them into `llms.txt`. Change them
   there. The prompts are in `README.md` and `docs/review.md`, each under a `<!-- prompt: ... -->`
   line that the maintainer's checks read.
6. The `version` in `.claude-plugin/plugin.json` follows the release tag, in three parts (`2026.12.1`,
   `2027.1.0`): installed copies update only when it changes. Name the release in the heading of its
   `log.md` entry, "(release 2026.12.1)"; `validate.mjs` compares the two.
7. Commit with Conventional Commits (below). One logical change per commit.

## Commit messages

Format: `<type>(<scope>): <description>` — imperative, lowercase after the colon, no final period,
subject at most 72 characters. Blank line, then a body that explains what and why, wrapped at 72.

Types: `content` (ideas, themes, index), `docs` (README and other docs), `feat` (new skill or
script), `fix` (wrong date, link, attribution, script bug), `refactor`, `ci`, `chore`, `revert`.
Scopes (optional): `idea`, `theme`, `index`, `log`, `skill`, `llms`, `ci`, `repo`.

```text
content(idea): add autoresearch overnight loop

Summarises the 2026-03-07 post in our own words with one short quote
and three Apply steps.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

Commits made with an AI assistant keep the `Co-Authored-By` trailer. An agent that did not write a
new idea checks it against its source; scripts check quotes and links; the maintainer decides what
the project does.
