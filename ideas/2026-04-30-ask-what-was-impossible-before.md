---
title: Look past speedups, to what should vanish and what was impossible
date: 2026-04-30
source: x
url: https://x.com/karpathy/status/2049903821095354523
also: [https://karpathy.bearblog.dev/sequoia-ascent-2026/]
themes: [agent-native-software, ai-progress]
summary: A new paradigm first gets used to speed up old work; look also for code that no longer needs to exist and for things no program could do.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Look past speedups, to what should vanish and what was impossible

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-04-30-ask-what-was-impossible-before.md>

In his own notes on his Sequoia Ascent 2026 talk, Karpathy says that people meet every new paradigm in the
same way: they use it to do the old things faster. He pushes on two other kinds of change. Some software
may no longer need to exist. His menu app can be one image in and one image out. A long install script
can be a page of text that you show to your agent, which fits the steps to your machine and fixes errors
on the way. Other things were not possible at all. A knowledge base that an LLM builds from mixed
articles and files has no classical version, because no program could compute over loose text like that.

## In his words

> "the obvious things are always in the realm of speeding up"
> — Andrej Karpathy, 2026-04-30

## Apply

- Go through a project with three questions. What can AI speed up? What is here only as scaffolding
  around one step that a model can now do? What could we do now that no program could do?
- Replace a complex `install.sh` with an `install.md` that describes the installation in words, and tell users to
  give it to their agent.
- Our reading: for the third question, look at the text nobody has time to read: tickets, transcripts,
  reviews, old documents.

## Context

- Post of 2026-04-30, written by him. His blog has an LLM-written summary and a cleaned transcript of the talk; he read both.
- Each example has its own idea: [Some apps should disappear into the model](2026-04-30-some-apps-should-disappear.md),
  [Software 3.0](2025-06-17-software-3-0-english-as-programs.md) (installers as text) and
  [Let an LLM compile and maintain your knowledge base](2026-04-02-llm-knowledge-bases.md).
- He makes the same point about his own output: [LLM help is less a speedup than an expansion](2026-01-26-llm-speedup-is-mostly-expansion.md).
