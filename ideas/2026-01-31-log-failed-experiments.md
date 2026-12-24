---
title: Log failed experiments with numbers, and retry them later
date: 2026-01-31
source: github
url: https://github.com/karpathy/nanochat/discussions/481
also: [https://github.com/karpathy/nanochat/blob/master/dev/LOG.md, https://github.com/karpathy/nanochat/blob/master/dev/LEADERBOARD.md]
themes: [research-and-training, verification]
summary: He keeps a dated log in the repo in which failed ideas get as much space as wins, because a failure today can turn into a gain after other changes.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Log failed experiments with numbers, and retry them later

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-01-31-log-failed-experiments.md>

nanochat keeps a file, `dev/LOG.md`, with one dated entry per experiment. Many entries are marked
as negative results. Each says what was tried, at which model size, the numbers against the
baseline, and a verdict such as "not adopted". Some name the branch that holds the dead code. The
write-up of the GPT-2 run has a "what didn't work" list next to the list of wins. Karpathy adds a
warning: an idea is almost impossible to rule out, so the list only means that it did not work
with moderate effort. His record later showed it. Two ideas he had tried by hand and
dropped, the smear gate and the backout skip connection, became gains when an agent found another
way to add them in March 2026.

## In his words

> "Note that it is very difficult (/impossible) to rule out an idea."
> — Andrej Karpathy, 2026-01-31

## Apply

- Keep one log file in the repo. Give each attempt a date, the hypothesis, the setting, the numbers
  against the baseline, and a verdict: adopted, not adopted, or abandoned for complexity.
- Log the failures too. Name the branch or commit with the code, so nobody has to write it again.
- Write "did not work at this size, with this much effort", not "does not work".
- Our reading: make your agent read the log before it proposes an experiment. After a large
  change, ask it which old failures deserve a second try.

## Context

- Discussion of 2026-01-31; the log runs from January to May 2026. A new training dataset won on the
  sixth attempt, after five logged failures.
- Old verdicts expire in both directions. In January 2026 he deleted gradient clipping, which had
  helped when he tested its removal earlier.
- Related: [Let the agent run experiments and keep a results log](2025-12-28-agent-runs-experiments-and-keeps-a-log.md) and
  [Give parallel agents one shared results board](2026-03-09-shared-results-board-for-agents.md).
