---
title: The bitter lesson as "turn the crank"
date: 2025-06-26
source: x
url: https://x.com/karpathy/status/1938278133465288715
also: []
themes: [research-and-training, ai-progress]
summary: Prefer methods that improve when you give them more compute without edits; break the rule on purpose only when you can afford to miss the next crank.
status: current
superseded_by:
anthropic: false
kind: view
---

# The bitter lesson as "turn the crank"

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-06-26-the-bitter-lesson-turn-the-crank.md>

He explains the bitter lesson as a preference for algorithms where you only turn a crank. When you get more compute, which is a faster crank, you should not have to change anything: you run it faster and the result improves. You can break this rule on purpose, and locally that is often right. The risk is that you may not be around when the new, faster crank arrives.

## In his words

> "you just crank faster to make better."
> — Andrej Karpathy, 2025-06-26

## Apply

- When you add a hand-made trick to a system, ask whether it would still help, or would block gains, with ten times more compute.
- Keep such tricks easy to remove.

## Context

- June 2025, a reply to a post on common misreadings of the bitter lesson. Related: [RL supervision through a straw](2025-10-17-rl-supervision-through-a-straw.md).
