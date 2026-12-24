---
title: RL gives thinking models strategies you cannot write by hand
date: 2025-01-28
source: x
url: https://x.com/karpathy/status/1884336943321997800
also: [https://x.com/karpathy/status/1993372017593335995]
themes: [research-and-training, context-and-prompting]
summary: RL on reasoning models yields cognitive strategies, such as backtracking and analogies, that people cannot write into the model by hand.
status: current
superseded_by:
anthropic: false
kind: practice
---

# RL gives thinking models strategies you cannot write by hand

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-01-28-cognitive-strategies-cannot-be-hand-programmed.md>

Karpathy says that RL on thinking models produces cognitive strategies: trying angles, making analogies, backtracking. People cannot hand-program these. The model may even develop an internal language that we cannot read. He notes that nobody has yet seen a Move 37 from these models. That was the brilliant AlphaGo move that a human would play with a chance of about 1 in 10,000.

## Apply

Our reading: all steps below go further than the idea itself. The post explains how the strategies
arise; it gives no advice on prompts.

- On hard problems, give the model room to think and set the goal and the check, not the method.
- Avoid long step-by-step recipes for reasoning models. See
  [success criteria, not steps](2026-01-26-success-criteria-not-steps.md).
- Test a hard task at higher effort before you rewrite the prompt.

## Context

- Posted 2025-01-28, soon after open reasoning models appeared.
- A day earlier he tied synthetic data to RL: see [Filtering synthetic data is crude reinforcement learning](2025-01-27-synthetic-data-and-rl-are-one-loop.md).
- On 2025-11-25, shown his 2012 blog post that called AI very far away, he said AI had gone far past what he expected. His old mistake was to assume that someone must find and write down the algorithm. Instead, it emerges when you pretrain and finetune a big network on many tasks.
