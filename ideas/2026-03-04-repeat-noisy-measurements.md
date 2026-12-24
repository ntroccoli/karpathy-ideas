---
title: Repeat a noisy measurement before you believe it
date: 2026-03-04
source: github
url: https://github.com/karpathy/nanochat/blob/master/dev/LEADERBOARD.md
also: [https://github.com/karpathy/autoresearch/discussions/43, https://x.com/karpathy/status/2031135152349524125]
themes: [verification, research-and-training]
summary: He ran the same training command seven times before he claimed a record, since single scores spread widely; small wins from one run may be luck.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Repeat a noisy measurement before you believe it

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-04-repeat-noisy-measurements.md>

For a new nanochat speed record, a model must beat GPT-2 on the CORE benchmark. Karpathy ran the
identical command seven times. The scores went from 0.2512 to 0.2677, around a threshold of 0.2565.
Three of the seven runs were below it, so one run could have shown either result. He claimed the
record on the mean, and used five runs for each of the next two records. He also tracks a second
number, validation loss, because it is smoother than the benchmark, and notes that it can be
compared only while the dataset stays the same. The autoresearch reports show a related trap. Two
changes that one overnight run had kept, a warmup phase and a lucky random seed, made the result
worse in the next run. For the warmup, the report says that other changes may have played a part.

## In his words

> "Because our training is mildly non-deterministic, we get a spread of CORE scores"
> — Andrej Karpathy, 2026-03-04

## Apply

- Run the unchanged baseline several times first. The spread tells you which gains are too small to
  believe.
- Report the mean and the spread of repeated runs for a result you will act on, not the best run.
- Pair a noisy benchmark with a smoother number that moves with it. State when the two are no
  longer comparable, for example after a data change.
- Re-run the wins that an agent loop kept, from a fresh start, before you merge them. Forbid gains
  from a new random seed.
- Our reading: do the same for prompts, agent checks and LLM judges, which also change from run to
  run.

## Context

- Leaderboard entries of March 2026 (runs 4, 5 and 6). The overnight report was written and posted
  by his agent on his behalf on 2026-03-08; it calls such small gains fragile.
- His long chart of 2026-03-09 shows the habit. The agent ran the unchanged baseline again as a "variance check",
  and one kept change is labelled "within noise".
- Related: [Autoresearch](2026-03-07-autoresearch-loop.md),
  [Models turn cagy on open-ended research](2026-03-08-cagy-models-and-chief-scientist.md) (the seed
  change) and [Any metric that is cheap to evaluate can be autoresearched](2026-03-09-autoresearch-gains-transfer.md).
