---
title: Autoresearch is not hyperparameter tuning
date: 2026-03-08
source: hn
url: https://news.ycombinator.com/item?id=47293311
also: [https://news.ycombinator.com/item?id=47444075, https://news.ycombinator.com/item?id=47445847, https://x.com/karpathy/status/2033319201381966157, https://github.com/karpathy/nanochat/blob/master/dev/LEADERBOARD.md]
themes: [research-and-training, verification]
summary: An agent loop is more than tuning: it edits any code and searches step by step, and when given outside ideas it added real new parts.
status: current
superseded_by:
anthropic: false
kind: view
---

# Autoresearch is not hyperparameter tuning

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-08-autoresearch-is-not-hyperparameter-tuning.md>

A critic said autoresearch is only hyperparameter tuning. Karpathy names three differences. The
agent may change code freely, so the idea of a "hyperparameter" dissolves. It needs no sweeps,
the parallel and wasteful standard method, because an agent works one step after another and can
use smarter searches such as binary search. Many settings have a U-shaped best value. And it is
fully automatic, with no human editing code. He admits that, out of the box, many changes were
plain tuning, because he had not tuned the prompt much. In a later round the agent was told to
draw ideas from the modded-nanogpt project. It then added new architecture parts, such as a smear
gate and a backout skip connection, and helped cut time to GPT-2 from 1.8 to 1.65 hours.

## Apply

- Give the agent a file of ideas to draw from (a repo or papers), not only a metric. He exported another
  researcher's blog post to markdown and queued its ideas for his loop.
- Let it edit code, not just a config, when you want more than tuning.
- Search serially with the agent: narrow each parameter by bisection instead of a grid.

## Context

- Replies on Hacker News, March 2026. Core idea: [the autoresearch loop](2026-03-07-autoresearch-loop.md).
- He had considered the name "autotune" and prefers "autoresearch".
- He had tried the same two parts by hand long before, and they made the model worse. The agent found a way to add
  them that helped: see [Log failed experiments](2026-01-31-log-failed-experiments.md).
