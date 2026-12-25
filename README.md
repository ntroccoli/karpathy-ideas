# Karpathy Ideas

Andrej Karpathy's public ideas on working with LLMs and agents, and a one-time check-up that holds the
way AI is used in your project against them. Paste one prompt and read what it finds; paste a second one
and it makes the changes. It asks you nothing, and it never touches your product's code.

**Unofficial.** Karpathy did not write, review or endorse this. The summaries are in our own words
and link to his; the steps are ours.

[![CI](https://github.com/ntroccoli/karpathy-ideas/actions/workflows/ci.yml/badge.svg)](https://github.com/ntroccoli/karpathy-ideas/actions/workflows/ci.yml)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE-CONTENT.md)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)

## 1. A one-time check-up

<a id="2-a-project-review"></a><a id="step-1-review-first-time-or-again"></a><a id="step-3-revisit-later"></a>

- **What it does:** your agent first reads the list of his ideas, one line each. Then it reads how AI
  is used in your project: what your agents are told (instructions, skills, briefs), what they remember,
  what they may do and what checks them, how the work is split and accepted, and what you had to say
  twice in your sessions. For each of these it opens the ideas that may speak to it, reads them whole,
  and looks for the place where each one shows.
- **It never touches your product.** It reads your code as far as it must to understand what happened.
  It proposes and changes only how AI is used: instructions, skills, templates, notes, settings, hooks.
  A bug it meets on the way gets one line, for you to mend as you see fit.
- **It asks you nothing.** What the project is for and what has annoyed you lately it takes from the
  project's own files and sessions, and it says at the top what it assumed. You may add a line of your
  own after the prompt, such as "What annoys me most is ...".
- **What you get:** proposals that each come from an idea of his: what he said, with the date and the
  link, the place in your project, the change, what it adds (which file, about how many lines) and what
  it costs you. A fault that none of his ideas speaks to gets one line and no proposal: the purpose is
  to bring his ideas into the way you use AI, not to fix your project. The report ends with its reach:
  the ideas it opened for each place, and the places it did not look at.
- **What you end up with:** the changes you chose, each with its check, and nothing of ours: no
  record, no plugin, no line that names this project.
- **What it does not promise:** fewer tokens.
- **What a run takes:** in our run of this version on a real project with a strong model, step 1 took
  10 minutes and read about 3 million tokens, nearly all from the cache. Step 2 took under 4 minutes: it
  changed three lines in two files and added its entry to the record that project keeps. The report is
  long, about 2,000 words: your choices come before its last part, so you may stop there.

### Step 1: see what it finds

Paste this, as it is, into the session that works on the project, while you are using it: it knows the
work, and what you said twice is in it. Take a fresh session when that one has sat idle for hours or is
nearly full, or when you want a second opinion.

<!-- prompt: review -->

```text
Do a one-time check-up of how AI is used in this project, against Karpathy's ideas: how I work with coding agents here, what they are told and how their work is checked. Not the product's code. Ask me nothing. Download https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt with curl into a temporary folder outside this project, and follow it. Download the files it names the same way and read them from disk, in full: a web fetch gives a summary, not the text. Change nothing until I choose. Delete what you downloaded before you report.
```

You get numbered proposals, each marked "do" or "your call". A "do" has already cost you something in
this project, and it never goes against a rule you wrote. Nothing has changed yet.

### Step 2: make the changes

Read the list. Then paste this in the same session:

<!-- prompt: apply-do -->

```text
Apply the ones marked do, in this session. Change only what agents read and how they are set up (instructions, skills, templates, notes, settings, hooks), never the product's code. Work on a new branch or after a backup, one change at a time. Say first what each change adds, and stop when it grows past that. Run its check, and stop at the first check that fails: tell me why, and do not bend the check. Before you change a file outside this project, show me the exact text and wait for my yes. Before you cut or move instructions, list each sentence that leaves and where it goes. At the end tell me what changed, what each check showed, and where the branch or the backup is.
```

To choose yourself, write "Apply 1 and 3." in place of the first sentence. To change nothing, you are
finished: nothing of ours is in your project.

### Step 3: tell us how it went (optional)

Your run can make the check-up better for everybody. A report says which of his ideas were proposed and
which you applied, where it found a fault that none of them speaks to, and where our text was unclear or
went wrong. Paste this in the same session, after step 1 or after step 2:

<!-- prompt: share -->

```text
Read https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/docs/field-reports.md and follow it. Draft a field report from this check-up at level 0 unless I choose 1 or 2, and write it to a local file. Scrub it, then show me the exact text and what you removed. Only after my yes, run gh issue create --repo ntroccoli/karpathy-ideas --title "Field report: <kind> <date>" --body-file <file>; without gh, give me the pre-filled new-issue link.
```

The agent drafts a short report in a fixed format, removes paths, names and secrets, and shows you the
exact text. Nothing is sent until you say yes; then it is a public issue under your own GitHub name. See
[field reports](docs/field-reports.md) for what is shared and how it is counted.

![The check-up: paste one prompt, the agent reads how AI is used in your project with his ideas in hand and asks nothing, you pick changes, a second paste applies them. Two more ways: browse or ask, and a task at hand. Changes only after your yes.](.github/three-ways.svg)

- **It reads private files:** [what the agent can see and how to limit it](docs/review.md#what-the-agent-can-see).
- **Will you run it again?** Ask the agent to keep a record ([details](docs/review.md)).
- **Only some places:** add "Go deep in: the skills, the briefs." after the prompt.
- **The prompts inside your product** (the ones your own software sends to a model) are product, so it
  leaves them out. To have them looked at, add "Look at the product's prompts too." after the prompt.
- **All 17 questions:** the check-up starts from his ideas, not from a list of questions. To have the 17
  questions of the [checklist](checklist.md) measured as well, add "Ask all 17." after the prompt
  ([details](docs/review.md#all-17-questions)).

Reviewed between 2026-11-09 and 2026-11-15? Run it again, and say so if you did not keep the record:
it repairs what [size limits of ours](corrections.md#c1-size-limits-of-ours-2026-11-09-to-2026-11-15)
cut.

### What you get

From a real check-up on a sample project made for our checks, shortened only by cutting:

> This check-up was done by a fresh session, not by one that did the project's work. […] I took your
> complaint from `logs/2026-11-10-skip-empty-rows.md`, and the costs from `docs/notes.md`.
>
> **The idea that would change most here** is [Agents bloat code and ignore style rules in
> AGENTS.md](https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-21-agents-ignore-code-style-rules.md).
> Your `npm run check` rule exists only as prose: the hook and CI run `npm test` alone. […]
>
> **Fixes**
>
> **1. Make the commit hook run the check (`.githooks/pre-commit`)**
>
> - **He said (2026-03-21):** agents skip style rules written in AGENTS.md, and hooks or slash commands
>   might be needed to clean up after them. [Agents bloat code and ignore style
>   rules](https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-21-agents-ignore-code-style-rules.md).
>   Our reading: he said it about code style; we apply it to your check.
> - **Here:** `AGENTS.md` says to run `npm run check` before every commit, but `pre-commit` runs only
>   `npm test`. The 2026-11-10 session read the rule and committed without running the check. […]
> - **Change:** add `npm run check || exit 1` to the hook. […] Done when a commit with an unused
>   variable in `src/` is refused.
> - **Adds:** one line in the hook and one changed line in `AGENTS.md`. The hook runs on every commit.
> - **Costs you:** a short wait per commit. […]
> - **Do.** About 1 hour lost on 11-05 and 2 hours on 11-11, one of them yours.
>
> […]
>
> **3. Narrow the delete permission (`.claude/settings.json`)**
>
> - **He said (2025-06-16):** agents should get a few specific kinds of action, not the power to run any
>   shell script. [Agent security is the wild
>   west](https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-06-16-agent-security-is-the-wild-west.md).
>   It fits directly.
> - **Here:** `Bash(rm -rf:*)` lets an agent delete any path without asking. […]
> - **Adds:** one changed entry, applied in every session.
> - **Your call.** No harm seen yet, though what it risks can't be undone.
>
> […]
>
> **What you said**
>
> "MAIN IS RED AGAIN. The rule is right there in AGENTS.md, why does nobody run the check??"
>
> The rule was read, but nothing enforced it. Fix 1 does, and fix 2 backs it up.
>
> **Seen, but not from his ideas**
>
> - Product: `scripts/release.mjs` exits successfully without a token, and with one only prints
>   "uploading". […] yours to mend.
> - The homemade lint that replaced ESLint on 11-03 only looks for unused names […]. The nearest idea,
>   about deleting features and packages, doesn't speak to weakened checks.
>
> […]
>
> **Your choice**
>
> Say **"apply the ones marked do"** (only fix 1), give numbers, or say **"apply none"**.
>
> **Reach**
>
> | Place                      | Ideas opened → outcome                                                                                                                                                                             |
> | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Prompts, briefs, templates | None in the project, only task titles in the logs                                                                                                                                                  |
> | What agents remember       | **Proposed:** people spirits. **Already followed:** system prompt learning (Lessons section), memory as plain files. **Not fitting:** append-and-review note (your notes are already newest first) |
>
> […] Run with Claude Code, Claude Sonnet 5.6.

## Things you could have

Karpathy keeps making small things for himself. You can have them too, on your own computer. Open one,
copy its link, and tell your agent:

```text
Build this for me, for my case. Read the whole file first, not a summary of it: <link>
```

1. **[A wiki that your agent keeps, with a map of it](ideas/2026-04-04-llm-wiki-layers-and-operations.md):**
   you drop in articles and notes, and it writes the pages and answers from them.
2. **[A map of your code](ideas/2026-09-12-codebases-as-spatial-maps.md):** the whole project as one
   picture. This one he only wished for.
3. **[A book reader that answers](ideas/2024-12-11-read-books-with-an-llm.md):** click a paragraph and ask.
4. **[A website without what annoys you](ideas/2013-11-23-change-a-website-with-your-own-extension.md):** a
   small browser extension of your own.
5. **[Where your computer time goes](ideas/2014-08-03-see-where-your-computer-time-goes.md):** your day as
   coloured strips, from a log that never leaves your computer.
6. **[The strongest case against you](ideas/2026-03-28-ask-llm-to-argue-the-opposite.md):** your plan or
   text, argued from the other side.
7. **[A long list, ranked by your question](ideas/2026-03-14-score-with-your-own-llm-prompt-and-paste-data.md):**
   flats, jobs or schools, each with a score and the reason.
8. **[A tracker for one goal](ideas/2026-02-19-a-one-page-tracker-for-one-goal.md):** one page that shows
   what is done and what this week still needs.
9. **[Pages from a talk or a recording](ideas/2026-04-30-turn-a-recording-into-pages-you-can-read.md):** a
   summary and a clean text.
10. **[Helpers for a foreign language](ideas/2025-02-27-small-helpers-for-a-foreign-language.md):** words
    for your flashcards, and sentences explained piece by piece.

The steps behind each link are ours. **[All of them, sorted by what you need](try.md).**

## 2. Browse or ask

Read the ideas [by theme](themes/) or [newest first](index.md), or ask what he said about something:

<!-- prompt: ask -->

```text
What does Karpathy say about <subject>? Download https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt with curl into a temporary folder, read it from disk, and follow "Browse or ask". Give the date and the source of each idea. Delete the downloaded files when we are done.
```

An LLM that cannot browse can take [llms-full.txt](llms-full.txt), every idea in one file.

## 3. A task at hand

The agent picks the few ideas that fit what you are about to do and writes them into your plan, brief
or prompt after your yes, or says "none fits".

<!-- prompt: task -->

```text
I am about to <what you will do; name the plan, brief or prompt file if there is one>. Download https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt with curl into a temporary folder outside this project, read it from disk, and follow "A task at hand": which of Karpathy's ideas fit this task, and what would each change in my plan? Change nothing until I say yes. Delete the downloaded files when we are done.
```

## A plugin, if you want the ideas at hand often

Optional, for Claude Code. It runs only when you call it: `/karpathy-ideas:review` is the check-up,
`/karpathy-ideas:ideas` takes a question or a task. It adds nothing to your other sessions
(measured; the estimate in `claude plugin details` is about 64 tokens).

```text
/plugin marketplace add ntroccoli/karpathy-ideas
/plugin install karpathy-ideas@karpathy-ideas
```

To remove it: `/plugin uninstall karpathy-ideas@karpathy-ideas`, then
`/plugin marketplace remove karpathy-ideas`.

## What is inside

- **One file per idea** in [ideas/](ideas/): the date, the link to the source, a summary in our
  words, one short quote at most, and steps to apply it. The steps are our translation of his idea;
  one marked "Our reading" goes further than the idea itself.
  [An example](ideas/2026-01-26-success-criteria-not-steps.md).
- **His newest view:** when he changes his mind, the older idea links to the newer one. Ideas marked
  *(Anthropic period)* are about Claude or Anthropic and date from after he
  [joined the company](https://en.wikipedia.org/wiki/Andrej_Karpathy) on 2026-05-19.
- **[check-up.md](check-up.md):** the steps your agent follows in the check-up. **[The
  checklist](checklist.md):** 17 questions, each with its ideas, measured when you ask for them.
- **[log.md](log.md)** says what each update added and what it changes for you, and
  **[corrections.md](corrections.md)** what we got wrong and how to repair it.

## How it is maintained

With [Claude Code](https://claude.com/claude-code), about once a month. An agent collects new public
posts and writes or revises the ideas; a second agent that did not write them checks the new ones
against their sources; scripts check quotes and links; the maintainer decides what the project does.
Corrections are welcome: a wrong date, a broken link, a summary that misreads the source. See
[CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## Legal

This is an independent project. Karpathy's name is used only to say whose ideas these are. Quoted
excerpts belong to him and are used for commentary with attribution; the licenses below do not cover
them. If you are the author or a rights holder and want something changed or removed, open an issue
or a private report, and it will be handled promptly. See [NOTICE.md](NOTICE.md).

- **License:** text (summaries, Apply steps, theme pages) is [CC BY 4.0](LICENSE-CONTENT.md); scripts
  and skills are [MIT](LICENSE). To cite the collection, see [CITATION.cff](CITATION.cff).
- **No warranty:** read every proposal before you apply it, and work on a branch or with a backup.
  The maintainer is not liable for what applying it changes.
