---
title: In Software 2.0 the dataset is the source code
date: 2017-11-11
source: blog
url: https://karpathy.medium.com/software-2-0-a64152b37c35
also: []
themes: [research-and-training, agent-native-software]
summary: With a trained model you state the goal through data and let a search write the program; you fix a failure by adding examples of it, not by writing code.
status: current
superseded_by:
anthropic: false
kind: practice
---

# In Software 2.0 the dataset is the source code

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2017-11-11-the-dataset-is-the-source-code.md>

This is the essay that named Software 2.0. A programmer of classic software picks one exact program,
line by line. In Software 2.0 you say what a good program must do, give a rough structure, and let
optimization search a large space for a program that does it. His drawing shows the difference: the
hand-written program is one point near the simple centre, the trained one is found in a wide area
that reaches far into complex programs. So the dataset is the real source code and training is the
compiler. The daily work is to grow and clean the data. He also names the price: you may have to choose
between a 90% model you understand and a 99% one you do not, and such models can fail silently.

## In his words

> "Gradient descent can write code better than you. I'm sorry."
> — Andrej Karpathy, 2017-08-04

## Apply

- When a trained model fails on a rare case, add labelled examples of that case. Do not patch it with an
  if-statement around the model.
- Keep the dataset in version control, with label edits as commits. Our reading: review each change and
  note why it was made.
- Use the model to find its own data bugs: look first at the examples with the highest loss, and at those
  it is least sure about (he imagined a tool that does this).
- Our reading: the same holds for prompts and evals. Turn each failure into a saved test case before you
  edit the prompt.

## Context

- Essay of November 2017. The quote is his post from August 2017, shown as a picture
  in the essay. The essay already ties the shift to tasks where you can evaluate the result again and
  again at low cost.
- Later steps: [Software 3.0 means programming computers in English](2025-06-17-software-3-0-english-as-programs.md),
  [Software 2.0 automates what you can verify](2025-11-17-software-2-automates-what-you-can-verify.md) and
  [One big neural net can replace a hand-written stack](2025-11-12-one-neural-net-replaces-the-handwritten-stack.md).
