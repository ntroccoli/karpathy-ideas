---
title: Do the task yourself, to know what a model's score means
date: 2014-09-02
source: blog
url: https://karpathy.github.io/2014/09/02/what-i-learned-from-competing-against-a-convnet-on-imagenet/
also: [https://karpathy.github.io/2011/04/27/manually-classifying-cifar10/, https://karpathy.github.io/2019/04/25/recipe/]
themes: [verification, research-and-training]
summary: He labelled 1,500 test images by hand to compare himself with the best model; human accuracy is not 100%, and doing the task shows how both fail.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Do the task yourself, to know what a model's score means

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2014-09-02-measure-your-own-accuracy-on-the-task.md>

In 2014 the best image model had an error of 6.7%. Karpathy found that number hard to judge without
a human score next to it, so he made one. He built a labelling page, trained himself on 500 images and
then labelled 1,500 test images. His error was 5.1%, against 6.8% for the model on the same images.
A few of the "right" answers (about 0.3%) were wrong, so nobody could reach zero. Lab mates with little training
made up to 15% errors. His conclusion: human accuracy is a curve that depends on effort and skill, not
one number. Sorting both sets of errors by type showed how each fails: the model missed small
objects, he missed dog breeds.

## In his words

> "Human accuracy is not a point. It lives on a tradeoff curve."
> — Andrej Karpathy, 2015-02-14

## Apply

- Before you trust an eval score, do a sample of its cases yourself, without looking at the answers.
- Write down how much effort your human score took. A rushed person and an expert are two baselines.
- Sort your errors and the model's errors by type. Count the types.
- Our reading: where you and the model agree against the answer key, check the key.
- No time for that? Have the test cases labelled twice, and score one set of labels against the other.

## Context

- The quote is from an update he added to the post in February 2015, after models had passed his score.
- He did the same with CIFAR-10 in 2011: 94% on 400 images. There he also guessed that models would stop
  near 85 to 90%. In 2015 he noted that they had reached 95% and that his guess was far off.
- "Monitor a human baseline" and "label twice" are also steps in his 2019 training recipe.
- Related: [Read a few cases in depth](2025-07-14-study-a-few-cases-not-dashboards.md) and
  [Public benchmarks are gameable, so keep your own evals](2025-11-18-go-talk-to-the-model-private-evals.md).
