---
title: Recursive self-improvement has already begun
date: 2025-06-30
source: x
url: https://x.com/karpathy/status/1939709449956126910
also: []
themes: [ai-progress, research-and-training]
summary: Self-improvement is not a sudden event; tools like IDEs, git and LLM completion have sped up building the next version for years, and nanoGPT is a fair test.
status: current
superseded_by:
anthropic: false
kind: view
---

# Recursive self-improvement has already begun

*Unofficial summary in our words.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-06-30-recursive-self-improvement-is-already-underway.md>

Reacting to a benchmark that asks coding agents to re-create the speed-ups people made to nanoGPT, he restated his view on self-improvement. It will not be a thing that did not exist and then suddenly does. Any tool that speeds up developers in building the next version counts: IDEs, search, git. Most programmers now use LLM completion and diffs, in larger and larger chunks. The benchmark is useful because it is tractable. Training GPT-2 fell from 45 minutes to 3. Agents recover little of that so far. He warns that nanoGPT is about 750 lines and covers only pretraining; real code bases are 100 to 1000 times larger.

## In his words

> "Recursive self-improvement has already begun a long time ago"
> — Andrej Karpathy, 2025-06-30

## Context

- June 2025. Related: [autoresearch loop](2026-03-07-autoresearch-loop.md) and [GPT-2 training cost is falling](2026-01-31-gpt2-training-cost-falling.md).
- The figure in the quoted paper shows what happens when an agent builds on its own earlier result:
  it recovered about 61% of the human speed-up at the first step, 23% at the second and nothing at
  the third. Our reading: check each step of a long chain, because errors add up.
