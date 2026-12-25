---
title: Learn the layer under your tool, because abstractions leak
date: 2016-12-19
source: blog
url: https://karpathy.medium.com/yes-you-should-understand-backprop-e2f06eab496b
also: [https://karpathy.github.io/2019/04/25/recipe/]
themes: [learning-and-education, research-and-training]
summary: Know what your tool does underneath: it can fail with no error, and a sensible-looking line, like a clip, can remove the very signal it learns from.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Learn the layer under your tool, because abstractions leak

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2016-12-19-learn-the-layer-under-your-tool.md>

Karpathy's Stanford students had to write the backward pass of a network by hand. Some complained:
the framework does this for you. His answer is practical. The automatic part is a leaky abstraction.
You cannot stack parts and trust that it makes them work. He gives examples where a network stops
learning with no error, for a reason you see only in the hidden half. One is from real code. A public
repository clipped its error value to be robust against outliers. Read top to bottom, the line looks
sensible. In the backward pass it removes the learning signal exactly where the error is largest. He
found it since he knew what happens below the line, and the authors fixed it.

## In his words

> "it is a leaky abstraction"
> — Andrej Karpathy, 2016-12-19

## Apply

- For the tool you depend on most, build a tiny version of its hidden part once, by hand.
- When you review a "safety" line (a clip, a catch, a default), ask what it does to the signal you need,
  not only whether the output looks fine.
- Our reading: LLM tools leak too. Learn what tokens, the context window, compaction and sampling do,
  since they explain errors that the chat window does not.
- Our reading: when an agent writes code on top of a library, have it explain the one layer below, and
  check that part yourself.

## Context

- Written in December 2016 after a course assignment in CS231n. In 2019 he repeated the point for all of
  neural network training: those who use it without understanding it are likely to fail.
- Related: [To learn something, build it yourself](2025-10-17-build-it-yourself-no-copy-paste.md),
  [You can outsource thinking, but not understanding](2026-03-31-understanding-is-the-bottleneck.md) and
  [Models write over-defensive error handling](2025-10-08-models-over-defensive-about-exceptions.md).
