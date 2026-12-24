---
title: Arrange the work once, then take yourself out of the loop
date: 2026-03-20
source: talk
url: https://podcasts.apple.com/us/podcast/no-priors-artificial-intelligence-technology-startups/id1668002688?i=1000756334966
also: []
themes: [agentic-coding, verification]
summary: A person who must type the next prompt holds the system back; feed agents from one queue of ideas, and only where results can be checked.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Arrange the work once, then take yourself out of the loop

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-20-arrange-the-work-once-and-leave-the-loop.md>

Karpathy says that he had become the bottleneck: a person who must type the next prompt holds the whole
system back. The aim is leverage. You put in few tokens, once in a while, and a lot of work happens. So he
asks how to rebuild a job so that he arranges it once and starts it. For a research lab he sketches one queue
of ideas, filled by people and by an agent that reads papers and repositories. Workers take an idea, try it,
and put what works on a feature branch. A person watches that branch and sometimes merges it. He gives two
cases where this fails. If you cannot evaluate the result, you cannot loop on it. And if you go too far ahead
of what the models can do, the setup is of no net use.

## In his words

> "the name of the game now is to increase your leverage"
> — Andrej Karpathy, 2026-03-20

## Apply

- Our reading: for a job you prompt step by step, write down each time you had to step in. For each one, ask what
  file, check or permission would have made it unnecessary.
- Keep the ideas in one queue that people and agents both fill. Agents take from it, and only what passed goes on a
  branch that you merge.
- Watch for a loop that overfits its metric. He expects this, and suggests that the system also proposes more
  metrics, so that together they cover the goal.
- Our reading: remove yourself from one step at a time, and go back when the results get worse.

## Context

- No Priors episode of 2026-03-20 (third-party transcript), where he explains why he built
  [autoresearch](2026-03-07-autoresearch-loop.md). How to set the goal and the limits is there and in
  [Give agents success criteria, not steps](2026-01-26-success-criteria-not-steps.md).
- It pulls against his advice for code you care about, where a person
  [watches the agent closely](2026-01-26-coding-agents-make-subtle-conceptual-mistakes.md). Our reading: what
  separates the two is whether a check can judge the result.
- Related: [Delegate long tasks](2026-02-25-delegate-long-tasks-decompose-well.md) and
  [Your skill and token use are the limit](2026-03-20-token-throughput-is-the-limit.md).
