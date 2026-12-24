---
title: When the prior overwhelms the likelihood
date: 2025-06-11
source: x
url: https://x.com/karpathy/status/1932925671770358113
also: []
themes: [llm-psychology]
summary: A model can answer from what it expects, not from the input: shown a doctored size illusion, o3 said two very different circles were the same size.
status: current
superseded_by:
anthropic: false
kind: view
---

# When the prior overwhelms the likelihood

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-06-11-when-the-prior-overwhelms-the-likelihood.md>

A user showed a model failing to read what a document or image really holds. Karpathy added an
example. The picture copies a well-known illusion in which two equal circles look different. But
here one circle really is many times larger than the other. The model thought for 37 seconds, named
the illusion and said that the two are the same size. He described this as the prior overwhelming
the likelihood: strong learned expectations beat the evidence in front of the model. This is a
useful way to model one type of LLM error. Our reading: the risk is highest when the input looks
like a famous case and one detail is different.

## In his words

> "It’s when the prior overwhelms the likelihood."
> — Andrej Karpathy, 2025-06-11

## Apply

- When you ask a model about a familiar-looking input, change a detail that breaks the usual pattern and check that the answer follows the change.
- Ask the model to quote or point to the exact part of the input that supports its answer.

## Context

- June 2025. Related: [LLMs are people spirits with deficits](2025-06-17-llms-are-people-spirits-with-deficits.md).
- Related:
  [Have the model transcribe an image before you ask about it](2025-02-27-transcribe-the-image-first.md).
