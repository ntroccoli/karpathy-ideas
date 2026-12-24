# Karpathy Ideas

Andrej Karpathy's public ideas on working with LLMs and agents, one file per idea, each with its
date and source. His advice is spread over hundreds of posts, talks and repositories, and it changes
as the models do. Your coding agent finds the ideas that fit your work and puts them to use.

**Unofficial.** Karpathy did not write, review or endorse this. The summaries are in our own words
and link to his; the steps are ours.

[![CI](https://github.com/ntroccoli/karpathy-ideas/actions/workflows/ci.yml/badge.svg)](https://github.com/ntroccoli/karpathy-ideas/actions/workflows/ci.yml)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE-CONTENT.md)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)

![Three ways to use the collection. A task at hand: the few ideas that fit go into your plan, brief or prompt, or the answer is "none fits". A project review: three questions, recent sessions read, then proposals you choose from. Browse or ask: by theme, newest first, or a question. Nothing changes without your yes.](.github/three-ways.svg)

## Three ways to use it

In Claude Code, install it once. In any other agent (Codex, Cursor, …) there is nothing to install:
paste the prompt of the way you want.

```text
/plugin marketplace add ntroccoli/karpathy-ideas
/plugin install karpathy-ideas@karpathy-ideas
```

### 1. A task at hand

"I am about to do X." The agent picks the few ideas that fit, shows what each one changes in your
plan, brief or prompt, and writes it there after your yes. When nothing fits, it says "none fits".

Claude Code: `/karpathy-ideas:ideas I am about to …`. Any agent:

<!-- prompt: task -->

```text
I am about to <what you will do; name the plan, brief or prompt file if there is one>. Download https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt with curl into a temporary folder outside this project, read it from disk, and follow "A task at hand": which of Karpathy's ideas fit this task, and what would each change in my plan? Change nothing until I say yes. Delete the downloaded files when we are done.
```

### 2. A project review

<a id="step-1-review-first-time-or-again"></a><a id="step-3-revisit-later"></a>

The agent asks you three questions, reads recent sessions, measures, and proposes changes with their
cost. You choose; nothing changes without your yes. It is an agent with your private files that
follows our text: [see what it reads and how to limit it](docs/review.md#what-the-agent-can-see).

What it costs: on our small sample project, with no session logs, Claude Sonnet took about 3 minutes,
read about 400,000 tokens (each re-read of its context counted) and wrote about 11,000. More code,
session logs to read and "ask all 17" make it grow, and applying the proposals comes on top.

Claude Code: `/karpathy-ideas:review`. Any agent, best in a fresh session:

<!-- prompt: review -->

```text
Download https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt with curl into a temporary folder outside this project, and follow it to review this project. Download the files it names the same way and read them from disk, in full: a web fetch gives a summary, not the text. Change nothing until I choose. Delete the downloaded files when we are done.
```

Then say "apply the ones marked do", "apply 1 and 3" or "apply none". The agent keeps a record in
`docs/karpathy-ideas.md`, so the next review reads only what is new.
[More about the review](docs/review.md): applying in a new session, running it again, sharing what it
found.

Reviewed between 2026-11-09 and 2026-11-15? Run it again: it repairs what
[size limits of ours](corrections.md#c1-size-limits-of-ours-2026-11-09-to-2026-11-15) cut.

### 3. Browse or ask

Read the ideas [by theme](themes/) or [newest first](index.md), or ask what he said about something.

Claude Code: `/karpathy-ideas:ideas what does he say about …?`. Any agent:

<!-- prompt: ask -->

```text
What does Karpathy say about <subject>? Download https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt with curl into a temporary folder, read it from disk, and follow "Browse or ask". Give the date and the source of each idea. Delete the downloaded files when we are done.
```

An LLM that cannot browse can take [llms-full.txt](llms-full.txt), every idea in one file.

## What you get

From a real run on a sample project (a small CSV tool made for our checks), shortened only by
cutting. The request: *"I am about to give docs/plan.md to an agent that will make this tool faster
overnight, alone."* Step 3 of that plan said "Keep the changes that feel faster".

> Five ideas fit your plan. The biggest gap is step 3: "feel faster" gives an agent working alone
> nothing to check. I have changed nothing. […]
>
> **2. [Repeat a noisy measurement before you believe it](ideas/2026-03-04-repeat-noisy-measurements.md)**
>
> Add to step 3:
>
> > Run the unchanged version 5 times first. Time each candidate 5 times and compare medians. A gain
> > smaller than the baseline's spread does not count. Before finishing, re-time the final version
> > against the original.
>
> - **Mine:** the count of 5 and the use of medians (the idea says to report mean and spread).
> - **Against:** it takes more of the night if each run is slow. […]
>
> Should I write all five into `docs/plan.md`, or only some?

And for a task that needs no idea, changing the year in a LICENSE file:

> **None fits.** Your plan is a one-line change and a commit, and none of Karpathy's ideas would
> change a step, check or sentence in it. […]

## What is inside

- **One file per idea** in [ideas/](ideas/): the date, the link to the source, a summary in our
  words, one short quote at most, and steps to apply it. The steps are our translation of his idea;
  one marked "Our reading" goes further than the idea itself.
  [An example](ideas/2026-01-26-success-criteria-not-steps.md).
- **His newest view:** when he changes his mind, the older idea links to the newer one. Ideas marked
  *(Anthropic period)* are about Claude or Anthropic and date from after he
  [joined the company](https://en.wikipedia.org/wiki/Andrej_Karpathy) on 2026-05-19.
- **[The checklist](checklist.md)** behind the review: 17 questions, each with its ideas, what to
  measure, and when it does not apply.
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
