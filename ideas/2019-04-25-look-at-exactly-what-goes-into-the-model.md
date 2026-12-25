---
title: Look at exactly what goes into the model
date: 2019-04-25
source: blog
url: https://karpathy.github.io/2019/04/25/recipe/
also: []
themes: [verification, context-and-prompting]
summary: Read the exact input just before the model gets it, decoded, to catch preparation bugs; while it trains, watch its output on the same fixed examples.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Look at exactly what goes into the model

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2019-04-25-look-at-exactly-what-goes-into-the-model.md>

In his training recipe Karpathy names one right place to look at your data: immediately before the
model receives it. Not the source files, and not the output of an earlier step. Take the raw input of
the call, decode it back into something a person can read, and look. He calls this the only source of
truth, and says it has saved him more often than he can count, because it showed bugs in the steps
that prepare the data. He also watches the model's output on the same fixed test examples while it
trains, to build a feeling for how it changes.

## In his words

> "This is the only “source of truth”."
> — Andrej Karpathy, 2019-04-25

## Apply

Our reading: all steps below go further than the idea itself. They carry it from training to LLM calls.

- Log the final request of an LLM call: system prompt, messages, tool list and retrieved text, after all
  templates have run. Read one in full before you change a prompt.
- Look for what a template hides: an empty variable, a cut document, the same block twice, an old rule.
- For a coding agent, read the start of one real session log, not only the instruction files on disk.
- Keep five fixed inputs. Read their outputs again after each change to the prompt or the model.

## Context

- Blog post, April 2019, written about image and text networks.
- Related: [Context engineering](2025-06-25-context-engineering.md),
  [Read a few cases in depth](2025-07-14-study-a-few-cases-not-dashboards.md) and
  [Expect silent failure](2019-04-25-expect-silent-failure-and-build-up-in-steps.md).
