---
title: Read a few cases in depth, not only dashboards
date: 2025-07-14
source: x
url: https://x.com/karpathy/status/1944885371957031005
also: [https://karpathy.github.io/2019/04/25/recipe/, https://x.com/karpathy/status/1974493474692173968, https://x.com/karpathy/status/2011884931895738383, https://www.youtube.com/watch?v=cdiD-9MMpb0]
themes: [verification, research-and-training]
summary: Close study of a few random cases teaches more than aggregate statistics over all cases; both help, but the aggregate view is overused.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Read a few cases in depth, not only dashboards

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-07-14-study-a-few-cases-not-dashboards.md>

Karpathy says he learns more from a detailed look at a few random examples than from dashboards
of statistics over every example. Both views are useful. The aggregate view, he says, is far
more common than it should be. For work with LLMs this means a score on an eval set tells you
how much, while a close read of single outputs tells you why. Our reading: an agent run is one
such case, so its full transcript is worth reading even when the pass rate looks fine.

## In his words

> "in-depth analysis of few random cases over dashboards of aggregate statistics"
> — Andrej Karpathy, 2025-07-14

## Apply

- Our reading: after each eval run, pick five cases at random, not only failures or favourites. Read
  the full input, output and trace, and write down what each case taught you before you look at the
  average again.
- Do this before you build anything. He spends hours on thousands of examples and looks for
  duplicates, broken entries, imbalance and noisy labels.
- Watch how you decide each case yourself. It shows what the system needs to see.
- Then write a small script that sorts and filters the cases by any property, and open the extremes.
  He says the outliers almost always show a bug in the data.
- Our reading: read the samples as your program receives them, not in a viewer. See
  [Look at exactly what goes into the model](2019-04-25-look-at-exactly-what-goes-into-the-model.md).
- When there is too much to read, read a random sample yourself before you ask an AI to summarise
  all of it.

## Context

- Posted 2025-07-14 with no thread. Steps 2 to 4 are from his
  [2019 training recipe](https://karpathy.github.io/2019/04/25/recipe/).
- In October 2025, on messages to a company's leaders, someone proposed an AI to sort them. He
  answered that AI would be one more layer between you and reality. With too much volume, he would
  first read a sample or skim.
- In January 2026 someone found a fault in a dataset by reading the samples. He called this the
  trick that makes you succeed where 90% fail. The fault did not show in the website's data viewer,
  only when the data was loaded in code.
- He said much the same of Tesla's Autopilot in
  [October 2022](https://www.youtube.com/watch?v=cdiD-9MMpb0): driving the car yourself is a source
  of truth, while numbers and plots hide a lot.
