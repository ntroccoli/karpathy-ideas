---
title: Get the best result first, then make it cheaper
date: 2023-05-23
source: talk
url: https://www.youtube.com/watch?v=bZQun8Y4L2A
also: [https://www.youtube.com/watch?v=c3b-JASoPi0]
themes: [context-and-prompting, agent-native-software]
summary: When you build with LLMs, start with the strongest model and rich prompts until the task works; only then try smaller models, shorter prompts or distillation.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Get the best result first, then make it cheaper

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2023-05-23-get-the-best-result-first-then-cut-the-cost.md>

Karpathy splits work on an LLM application into two goals, in a fixed order. Goal one is the best
possible performance. Use the most capable model, detailed prompts, retrieved context, examples and
tools, and spend time on the whole chain, not on one prompt. Goal two is cost. Only when the thing works, try a
cheaper model for some queries or a shorter prompt. He repeated this to founders in March 2024. Run
10 or 20 prompts and pick the best answer if that is what it takes. A system that works well has a
second use: run it over many cases to make labels, and finetune a small, cheap model on them.
Finetuning comes after prompting is used up, because it needs more skill and slows each iteration.

## In his words

> "Once you have the top possible performance, attempt cost saving measures"
> — Andrej Karpathy, 2023-05-23

## Apply

- Build the first version of an LLM step with the strongest model you can use. Do not tune the cost yet.
- Our reading: save its good outputs as a test set.
- Then lower one thing at a time: the model, the prompt length, the number of samples. Our
  reading: keep a change only if the test set still passes.
- Try finetuning last. Use the expensive version's outputs as training data.
- Our reading: in an agent setup, give a new kind of task to the strong model first. Move it to a
  cheaper model when you have a check that shows no loss.

## Context

- *State of GPT*, Microsoft Build 2023, slide "Default recommendations", and his talk at Sequoia's AI
  Ascent in March 2024. The model names of that time (GPT-4, then GPT-3.5) are dated. The order is not.
- This is about building something that runs many times. For his own chat questions he does the
  reverse: [Try a fast model first](2025-02-27-fast-model-first-thinking-model-for-hard.md).
- Related: [Finetune a small model to narrow the scope](2025-10-01-finetune-small-model-for-narrow-scope.md).
