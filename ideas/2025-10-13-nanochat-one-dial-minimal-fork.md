---
title: Keep the codebase minimal and forkable, with one dial
date: 2025-10-13
source: github
url: https://github.com/karpathy/nanochat
also: [https://x.com/karpathy/status/1977755427569111362, https://x.com/karpathy/status/1977755430093980034, https://github.com/karpathy/nanochat/discussions/1, https://x.com/karpathy/status/1977772071351640114, https://x.com/karpathy/status/2018810178519638131]
themes: [research-and-training, agent-native-software]
summary: nanochat avoids configuration frameworks; one integer (depth) sets all other hyperparameters, and changes must work at every depth.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Keep the codebase minimal and forkable, with one dial

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-10-13-nanochat-one-dial-minimal-fork.md>

nanochat is a full pipeline for training a small chat model: tokenizer, pretraining, finetuning,
evaluation and a chat interface. It is built around one setting, `--depth`, the number of
transformer layers. Width, heads, learning rates, training length and weight decay all follow from
it, so each model in the series is compute-optimal. A candidate change must be principled enough
to work at every depth. The contributing notes reject big config objects, model factories and
long if-then chains. The goal is one readable, hackable, maximally forkable baseline that runs
from start to finish. Such code is also easy for an agent to read and change.

## In his words

> "everything else is based off of that as the single slider of complexity"
> — Andrej Karpathy, 2025-10-13

## Apply

- Replace many tuning knobs with one parameter and derived rules. Reject changes that only work at
  one setting.
- Prefer one cohesive codebase to a framework with plugin points, so a model can read it all.
- Add a leaderboard-style metric (here, time to reach GPT-2 quality) to focus contributions.
- Test changes on a small version first (a 12-layer run of about five minutes).

## Context

- Repository created 2025-10-13; README text is from the 2026 version (the leaderboard and the
  January 2026 miniseries). Later, agents tuned this code: see
  [Autoresearch](2026-03-07-autoresearch-loop.md).
- In October 2025 its roughly 8,000 lines trained a tokenizer, pretrained, midtrained, finetuned, ran optional RL and served a chat UI. The report card of that time showed the source size next to the lockfile size: see [Measure a project's weight with its lockfile](2025-10-14-count-dependencies-with-the-lockfile.md).
- The rule that a change must work at every depth entered the README on 2026-02-05. In July 2026 he
  deleted the web UI and the report generator as bloat; a command-line chat remains. See
  [Delete features on purpose](2026-07-03-delete-features-code-is-nearly-free.md).
- He built the whole pipeline first and tuned later. At the start, no model detail had more than one
  trial run behind it.
- In February 2026 he left out a faster number format that needs newer hardware. He prefers a
  community 100 times larger that can take part.
