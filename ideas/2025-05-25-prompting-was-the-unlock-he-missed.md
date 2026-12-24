---
title: Prompting was the unlock he missed in 2015
date: 2025-05-25
source: x
url: https://x.com/karpathy/status/1926455303047970971
also: [https://x.com/karpathy/status/1926460158063882401, https://x.com/karpathy/status/2098828290152944093]
themes: [ai-progress, research-and-training]
summary: In 2015 he missed that one set of weights could do many tasks if you just ask; a blind spot like this can move timelines more than new evidence.
status: current
superseded_by:
anthropic: false
kind: view
---

# Prompting was the unlock he missed in 2015

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-05-25-prompting-was-the-unlock-he-missed.md>

On "timeline compression", he said that in the char-rnn days one simple claim would have changed his view fast. The claim: make a text model bigger, fine-tune it on Q&A data such as StackOverflow, and it might become a useful assistant. Instead he waited seven years for InstructGPT. He says he did not see how general text generation is. He knew you could fine-tune it for single tasks, such as translation or image captions. The meta-idea of prompting was the missing piece: one fixed set of parameters can do all the tasks if you ask in the prompt. He frames it as a conceptual blind spot, not as evidence.

## In his words

> "it's the meta of prompting that is a major conceptual unlock"
> — Andrej Karpathy, 2025-05-25

## Apply

- When you forecast, list the assumptions you hold without proof. Ask which one a single new framing could remove.

## Context

- May 2025, in a thread on short AI timelines. Related: [system prompt learning](2025-05-10-system-prompt-learning.md).
- He repeated it in September 2026: with StackOverflow instead of Linux source code as training
  text, he might have seen in 2015 that such a model can answer questions.
