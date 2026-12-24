---
title: Expect silent failure, so start simple and add one thing at a time
date: 2019-04-25
source: blog
url: https://karpathy.github.io/2019/04/25/recipe/
also: []
themes: [verification, research-and-training]
summary: A broken neural net often raises no error, only gets a bit worse; start from a simple end-to-end version you trust and add one piece at a time.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Expect silent failure, so start simple and add one thing at a time

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2019-04-25-expect-silent-failure-and-build-up-in-steps.md>

Karpathy's recipe for training neural networks starts from one fact: they fail silently. Ordinary
code throws an error when you misuse it. A badly set up network trains anyway and works a bit worse,
so moving fast ends in pain. His process goes from simple to complex. Before any
model code he looks at the data itself, for hours. Then he builds the whole path, training and
evaluation, around a model too simple to get wrong. He compares it with dumb baselines, one of
them blind: it gets empty inputs, and the real model must beat it. He checks that it can learn two
examples by heart, then adds one thing at a time, and checks that each brings the gain he expected.
At the start, do not be a hero: copy the simplest design that is known to work.

## In his words

> "a “fast and furious” approach to training neural networks does not work"
> — Andrej Karpathy, 2019-04-25

## Apply

Our reading: he wrote about training networks. The steps below carry the recipe over to LLM and
agent systems, which also give a plausible answer when a part is broken.

- Look at the real inputs first, before you build:
  [Read a few cases in depth](2025-07-14-study-a-few-cases-not-dashboards.md).
- Then build the full path with the simplest parts: one prompt, one model call, the evaluation. Add
  retrieval, tools, memory or more agents one by one, and measure after each.
- Run a blind baseline: the same evaluation without the documents, the skill or the context. If the
  score stays the same, that part does nothing.
- Run two cases by hand until they are perfect before you run a hundred.
- Start from the simplest published design for the same problem. Invent later.
- When nothing looks broken, do not take it as proof. Look for the check that would show it, and
  [say what you expect before you run it](2024-06-09-say-what-you-expect-before-you-run-it.md).

## Context

- Blog post, April 2019, from the time he led AI at Tesla. Details about image networks have aged; the
  order of work has not.
- The same post advises to write a very specific version first, make it work, and generalise it later
  while the result stays the same. In 2026 he gave agents the same pattern:
  [Give agents success criteria, not steps](2026-01-26-success-criteria-not-steps.md).
- Related: [Look at exactly what goes into the model](2019-04-25-look-at-exactly-what-goes-into-the-model.md) and
  [Keep the AI on a tight leash](2025-04-24-ai-assisted-coding-rhythm.md).
