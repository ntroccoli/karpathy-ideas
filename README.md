# Karpathy Ideas

Find out what to change in how you work with coding agents: copy one text, later a second one, and you
are finished. Below that: things you could have, and what Andrej Karpathy said about working with AI.

**Unofficial.** Karpathy did not write, review or endorse this. The summaries are in our own words
and link to his; the steps are ours.

[![CI](https://github.com/ntroccoli/karpathy-ideas/actions/workflows/ci.yml/badge.svg)](https://github.com/ntroccoli/karpathy-ideas/actions/workflows/ci.yml)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE-CONTENT.md)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)

<a id="1-a-one-time-check-up"></a><a id="2-a-project-review"></a><a id="step-1-review-first-time-or-again"></a><a id="step-3-revisit-later"></a>

## 1. A check-up in two texts

Use the session you already work in, in the project you want checked. Copy each text as it is: there is
nothing to fill in, nothing to install and nothing to download.

### Step 1: see what to change

<!-- prompt: step-1 -->

```text
Review how I work with coding agents in this project. First ask me one thing, what has gone wrong
or annoyed me lately, and wait for my answer. Then read our last sessions, the instruction files
and the written decisions. Look above all where agents do not look by themselves: which checks and
commands took the most time, and what they found; what I had to say twice, or found myself after
the checks had passed; which written rules were broken again, and which lessons or suggestions got
lost; what wakes the longest session, and how much it reads again; and who besides its author
reads a change. Suggest only what would stop something that has already cost us, the most costly
first, and count what each change would cost me. If a suggestion goes against a written decision
or a habit of mine, say so, and set no size limits on texts. For each: what happened (how often,
where), the change, my cost, how to check it, and "do" or "your call". Leave out what you could
not defend, say in one line what you found fine, and keep it short enough to read at once. Change
nothing until I choose.
```

It asks you one question. After your answer it reads, and gives you a short list of changes, each marked
"do" or "your call". Nothing changes yet. It looks at:

- **Checks and commands that take long, and what they find.** A part earns its place when its gain beats
  its [full cost](ideas/2022-10-29-count-the-full-cost-of-every-part.md). He said it of car sensors; for
  checks it is our reading.
- **What you said twice, or found yourself after the checks had passed.** His team at Tesla reviewed
  [every moment a person had to step in](ideas/2025-12-31-review-every-intervention-until-zero.md). For
  your agent it is our reading.
- **Written rules that were broken again.** He sees agents
  [ignore the style rules in their instruction file](ideas/2026-03-21-agents-ignore-code-style-rules.md).
- **Lessons and suggestions that got lost.** He wants a model to
  [write down its own lessons](ideas/2025-05-10-system-prompt-learning.md) after a task.
- **How much the longest session reads again, and what wakes it.** A model
  [reads the whole chat each time](ideas/2025-02-27-fresh-chat-per-topic.md), and old text can distract
  it. To look at what wakes it is ours.
- **Who besides its author reads a change.** Agents make
  [wrong assumptions and do not say so](ideas/2026-01-26-coding-agents-make-subtle-conceptual-mistakes.md),
  so he reads the code he cares about.

The two texts are ours, and so is the rule that a change must stop something that has already cost you.

### Step 2: make the changes

Read the list. Then paste this in the same session:

<!-- prompt: step-2 -->

```text
Apply the ones marked do. Work on a branch or with a backup, one change at a time. Run its check
and stop at the first one that fails: tell me why, and do not bend the check. Show me the exact
text and wait for my yes before you change anything outside this project. Before you cut or move
instructions, list each sentence that leaves and where it goes. At the end tell me what changed,
what each check showed, and where the backup is.
```

You want one that is marked "your call" too, or not all of the others? Say so in your own words. If the
agent worked on a branch, tell it to merge when you are content. Only your changes stay.

- **It reads private files,** your past sessions among them:
  [what the agent can see and how to limit it](docs/review.md#what-the-agent-can-see).
- **You ran an earlier check-up?** The prompt you saved still works. With a record
  (`docs/karpathy-ideas.md`), or after a review between 2026-11-09 and 2026-11-15, whose
  [size limits of ours](corrections.md#c1-size-limits-of-ours-2026-11-09-to-2026-11-15) need a repair,
  use [the long check-up](docs/review.md).

### What you get

From a run on a sample project made for our checks, shortened only by cutting:

> **1. Make the pre-commit hook run the check: do**
>
> - **What happened:** it happened twice, in both sessions that have logs. […] Main was broken for a day,
>   and the next session spent about an hour finding it. […]
> - **Why it got through:** each time the hook ran only `npm test`, it passed, and the agent reported
>   done. On 11-10 the agent had read the rule first, so writing it more firmly is unlikely to help. […]
> - **Change:** Add `npm run check || exit 1` to `.githooks/pre-commit`. […]
> - **Your cost:** two small edits. Each commit also runs two short scripts […].
> - **How to check:** add `var unused = 1;` to `src/index.js` and try to commit. It should be refused. […]
>
> **2. Run the check in CI too: your call** […]

After step 2:

> Item 1 is applied on the branch `hook-runs-check`, and its check passed: a commit with an unused variable
> was refused. […] To undo everything, switch to `main` and delete the branch.

## 2. Things you could have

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

<a id="2-browse-or-ask"></a><a id="3-a-task-at-hand"></a>

## 3. Browse or ask

Read his ideas [by theme](themes/) or [newest first](index.md), or ask what he said about something:

<!-- prompt: ask -->

```text
What does Karpathy say about <subject>? Download https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt with curl into a temporary folder, read it from disk, and follow "Browse or ask". Give the date and the source of each idea. Delete the downloaded files when we are done.
```

You are about to do something? Ask which ideas fit. The agent shows what each one would change in your
plan, or says "none fits":

<!-- prompt: task -->

```text
I am about to <what you will do; name the plan, brief or prompt file if there is one>. Download https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt with curl into a temporary folder outside this project, read it from disk, and follow "A task at hand": which of Karpathy's ideas fit this task, and what would each change in my plan? Change nothing until I say yes. Delete the downloaded files when we are done.
```

An AI that cannot browse can take [llms-full.txt](llms-full.txt), every idea in one file.

## A plugin, if you want this at hand often

Optional, for Claude Code. It runs only when you call it: `/karpathy-ideas:review` is the check-up,
`/karpathy-ideas:ideas` takes a question or a task.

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
