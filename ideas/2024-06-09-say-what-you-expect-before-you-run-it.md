---
title: Say what number you expect before you run it
date: 2024-06-09
source: talk
url: https://www.youtube.com/watch?v=l8pRSuU81PU
also: [https://karpathy.github.io/2019/04/25/recipe/]
themes: [verification, research-and-training]
summary: In his GPT-2 rebuild he predicts results before he runs them, changes one thing at a time and looks for the cause of a miss, so silent errors still show.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Say what number you expect before you run it

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2024-06-09-say-what-you-expect-before-you-run-it.md>

In a four-hour video Karpathy rebuilds GPT-2 from an empty file. The way he works is as useful as the
code. Before a run he says what he expects and why. A random model should score a loss near 10.8,
since all 50,257 tokens are equally likely. He sees about 11 and goes on. He first makes the model
memorise one tiny batch, to prove that it can learn at all. For speed work he sets a baseline, changes
one thing, and compares the time and the loss. The time should fall and the loss should stay the
same. When a change promised 8 times and gave 3, he did not shrug. He looked for the cause and found
that memory was the limit. His known-good reference is the original model, whose weights he loads first.

## Apply

- Before each run, write one line: the number you expect and the reason. Compare after the run.
- Test on the smallest case first, where you know what success looks like.
- Change one thing per run. Record the time and a value that must not change.
- When a result misses the forecast, even on the good side, find out why before the next change.
- Our reading: ask the agent for the same line in its experiment log: "expected", "got", "why". A surprise
  with no "why" is the run to read yourself.

## Context

- *Let's reproduce GPT-2 (124M)*, June 2024. Not every miss was solved: one speed-up broke his sampling and
  evaluation code, and he turned it off and said that he did not know why. He typed the code himself, with GitHub Copilot
  completions, and committed each step to git, so the history shows the build.
- Related: [Let the agent run experiments and keep a results log](2025-12-28-agent-runs-experiments-and-keeps-a-log.md),
  [Autoresearch](2026-03-07-autoresearch-loop.md) and
  [Port by testing against your own reference](2026-01-03-port-with-equality-tests.md).
- He gave the same advice in his 2019 training recipe: state what you think will happen, then test
  it. See [Expect silent failure](2019-04-25-expect-silent-failure-and-build-up-in-steps.md).
