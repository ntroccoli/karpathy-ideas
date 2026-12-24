# Karpathy Ideas

Andrej Karpathy's public ideas on working with LLMs and agents, and a one-time check-up that holds how
you work with them against his ideas. Paste one prompt, answer two questions, pick changes, and you are
finished.

**Unofficial.** Karpathy did not write, review or endorse this. The summaries are in our own words
and link to his; the steps are ours.

[![CI](https://github.com/ntroccoli/karpathy-ideas/actions/workflows/ci.yml/badge.svg)](https://github.com/ntroccoli/karpathy-ideas/actions/workflows/ci.yml)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE-CONTENT.md)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)

## 1. A one-time check-up

<a id="2-a-project-review"></a><a id="step-1-review-first-time-or-again"></a><a id="step-3-revisit-later"></a>

- **What it does:** your agent first reads the list of his ideas, one line each. Then it reads how you
  work with coding agents: the project you run it in, your user-level agent files (instructions,
  settings, skills) and two or three recent sessions. It matches your problems with his ideas, and his
  ideas with your project, and opens every idea before it writes about it.
- **What you get:** proposals that each come from an idea of his: what he said, with the date and the
  link, what happens in your project, the change and what it costs you. It also answers what you
  complained about, in your own words. A fault that none of his ideas speaks to gets one line and no
  proposal: the purpose is to bring his ideas into your project, not to fix it in general.
- **What you end up with:** the changes you chose, each with its check, and nothing of ours: no
  record, no plugin, no line that names this project.
- **What it does not promise:** fewer tokens.
- **What a run takes:** 7 to 9 minutes in our five runs on two real projects with a strong model, and
  about 3 million tokens read, nearly all from the cache. A larger project takes more.

Open your agent in the project, best in a fresh session, and paste this as it is:

<!-- prompt: review -->

```text
Do a one-time check-up of how I work with coding agents, in this project and in my user-level agent files. Download https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt with curl into a temporary folder outside this project, and follow it. Download the files it names the same way and read them from disk, in full: a web fetch gives a summary, not the text. Change nothing until I choose. Delete the downloaded files when we are done.
```

It asks you two things and waits: what the project is for, and what has gone wrong or annoyed you
lately. Then you get numbered proposals. Say "apply the ones marked do", "apply 1 and 3" or "apply
none". Nothing changes before that.

![The check-up: paste one prompt, answer two questions, pick changes, finished. Two more ways: browse or ask, and a task at hand. Changes only after your yes.](.github/three-ways.svg)

- **It reads private files:** [what the agent can see and how to limit it](docs/review.md#what-the-agent-can-see).
- **Will you run it again?** Ask the agent to keep a record ([details](docs/review.md)).
- **All 17 questions:** the check-up starts from his ideas, not from a list of questions. To have the 17
  questions of the [checklist](checklist.md) measured as well, add "Ask all 17." after the prompt
  ([details](docs/review.md#all-17-questions)).

Reviewed between 2026-11-09 and 2026-11-15? Run it again, and say so if you did not keep the record:
it repairs what [size limits of ours](corrections.md#c1-size-limits-of-ours-2026-11-09-to-2026-11-15)
cut.

### What you get

From a real check-up on a sample project made for our checks, shortened only by cutting:

> The idea of his that would change most here is [Agents bloat code and ignore style rules in
> AGENTS.md](https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-21-agents-ignore-code-style-rules.md).
> Your `npm run check` rule exists only as prose, and main broke twice when it was skipped. […]
>
> **Fixes**
>
> **1. Make the hook and CI run the check**
>
> - **He said (2026-03-21):** agents don't follow style rules in AGENTS.md, and hooks or slash commands
>   could clean this up. [Agents bloat code and ignore style rules in
>   AGENTS.md](https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-21-agents-ignore-code-style-rules.md).
>   Our reading: he said it about code style; we apply it to your check, as a gate the agent must pass.
> - **Here:** `.githooks/pre-commit` and CI run only `npm test`. Both logged sessions committed without
>   the check, one right after reading the rule. Both of those commits […] broke main.
> - **Change:** Add `npm run check || exit 1` to `.githooks/pre-commit`. […]
> - **Done when:** a commit with an unused variable in `src/` is rejected, and a CI run shows the check
>   step passing.
> - **Costs you:** a short wait on each commit and CI run. […]
> - **Do:** notes record about an hour lost on 11-05 and two hours on 11-11, one of them yours.
>
> […]
>
> **Worth trying**
>
> **3. Count the times you have to step in**
>
> - **He said (2025-12-31):** his old Autopilot team reviewed each moment a person had to take over,
>   sorted the causes and planned work to bring the count to zero. [Review every human
>   intervention](https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-12-31-review-every-intervention-until-zero.md).
>   Our reading: he said it about self-driving; we apply it to your coding sessions. […]
> - **Your call:** the repeated check failure is the only repeat seen so far.
>
> **What you said**
>
> | Your words                                                                                 | Answer                                                                   |
> | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
> | "MAIN IS RED AGAIN. The rule is right there in AGENTS.md, why does nobody run the check??" | Proposal 1. The hook that runs on every commit never included the check. |
>
> **Seen, but not from his ideas**
>
> - `src/index.js` splits lines on every comma, so quoted fields containing commas will be broken
>   apart. […]
>
> You can say **"apply the ones marked do"** (that's 1), give numbers, or say **"apply none"**. […]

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
