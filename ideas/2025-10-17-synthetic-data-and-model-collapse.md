---
title: Model outputs are silently collapsed, so synthetic data needs entropy
date: 2025-10-17
source: talk
url: https://www.dwarkesh.com/p/andrej-karpathy
also: [https://www.youtube.com/watch?v=hM_h0UA7upI]
themes: [research-and-training, llm-psychology]
summary: Each answer from a model looks fine, but ask ten times and they are nearly the same; training on many lowers quality. People too need outside input.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Model outputs are silently collapsed, so synthetic data needs entropy

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-10-17-synthetic-data-and-model-collapse.md>

Karpathy asks why we cannot let a model think about a book and train on that. Any one sample
looks good. But ask ten times and the answers are almost the same, because the model covers only a
small part of the space of possible thoughts. Ask a chatbot for a joke and it knows about three.
Train on enough of this output and quality falls. People collapse too: children say surprising
things, adults repeat themselves. His fix for people is to seek entropy, for example by talking to
others. For models it is a research problem. He also says reading a book should be a set of
prompts for you to think with, which LLM pre-training does not do.

## In his words

> "They’re silently collapsed."
> — Andrej Karpathy, 2025-10-17

## Apply

- Do not train or fine-tune on a pile of your own model's output without checking its variety.
- Force variety with a different persona in each prompt. For synthetic data he points to a set of a billion
  short invented backgrounds: ask for the answer as told to this person, then to that one. Our reading: do
  the same for brainstorming, and do not ask ten times with one prompt.
- Bring human or external input into agent notes, so they do not become a loop of the same views.

## Context

- Dwarkesh Patel interview, 2025-10-17. The reading-as-prompts point links to his later
  interest in LLM-written knowledge bases (see [Outsource thinking, not understanding](2026-03-31-understanding-is-the-bottleneck.md)).
- First raised on [No Priors](https://www.youtube.com/watch?v=hM_h0UA7upI) (2024-09-05). There he
  was more hopeful: synthetic data is the future, if you keep its variety. In the 2025 interview he
  warns writers of the same effect: a model silently gives everyone the same text.
