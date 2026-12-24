---
title: Find valuable domains that are verifiable and undertrained
date: 2026-04-30
source: blog
url: https://karpathy.bearblog.dev/sequoia-ascent-2026/
also: [https://www.youtube.com/watch?v=96jN2OCOfLs]
themes: [ai-progress, verification]
summary: Founders can win by building an environment where models try actions and get reliable rewards in a valuable field the big labs have not targeted.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Find valuable domains that are verifiable and undertrained

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-04-30-find-valuable-verifiable-environments.md>

Asked what founders should do while the labs race ahead in coding and maths, Karpathy gives one
angle. A task that can be checked is tractable, because reinforcement learning can train on it at
length. That holds even when the labs do not focus on it. If you can build such an environment, or
diverse examples, you can finetune a model yourself, with good results. He says
that there are valuable environments that are not in the mix of the frontier labs, and he keeps his
own examples to himself. The LLM-written summary of the talk calls this a startup wedge.

## Apply

- List the tasks in a field and mark which have an automatic pass or fail signal.
- Build the environment first: a simulator, a test suite, a scorer. It makes the later model
  work possible, and it has value on its own as an eval.
- Check the base model on the task. If it fails on basic steps, you may be off its rails.

## Context

- Builds on [Jagged intelligence follows verifiability and training focus](2026-03-20-jagged-intelligence-follows-verifiability.md) and
  [Software 2.0 automates what you can verify](2025-11-17-software-2-automates-what-you-can-verify.md).
- Our reading: this is a founder hypothesis from a talk, not a tested result.
- Source: the transcript of his Sequoia Ascent 2026 talk, cleaned by an LLM. He published it on his blog on
  2026-04-30 after an LLM-written summary, and read both.
