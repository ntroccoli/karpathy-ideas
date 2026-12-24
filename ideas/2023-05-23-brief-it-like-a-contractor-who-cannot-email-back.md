---
title: Write the prompt for a contractor who cannot email you back
date: 2023-05-23
source: talk
url: https://www.youtube.com/watch?v=bZQun8Y4L2A
also: []
themes: [context-and-prompting]
summary: Put context, facts and instructions in the prompt as if the reader could never ask a question, then add what a person would do unasked and a model will not.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Write the prompt for a contractor who cannot email you back

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2023-05-23-brief-it-like-a-contractor-who-cannot-email-back.md>

Karpathy gives a test for a detailed prompt. Imagine that you hand the task to a contractor who
cannot email you back. What would you have to tell them? You would give the context, the
information they need and clear instructions. Then he adds a second step. A contractor is a clever
person with an inner monologue, and an LLM is not. It does not know what it is bad at, and it does
not stop to check itself. So write for the model's psychology too: show examples, spread the
reasoning over steps, and say when to use a tool.

## In his words

> "what would you tell a task contactor if they can't email you back?"
> — Andrej Karpathy, 2023-05-23 (slide; "contactor" is as printed)

## Apply

- Before you send a brief, read it as a stranger. List every question you would have to ask. Answer
  them in the brief.
- Name the tool for work the model does badly: "Do not add these numbers yourself. Use the calculator."
- Pick examples that are close to the real case and different from each other.
- Our reading: this fits best when an agent runs alone or when one agent briefs another. In a chat, the
  model can ask and you can answer.

## Context

- *State of GPT*, Microsoft Build 2023, slide "Default recommendations". Prompts were longer then.
- In November 2026 he said strong models need fewer words: [With strong models, write shorter prompts](2026-11-01-shorter-prompts-fewer-bits.md). Our reading: the two fit together. Leave out what the model
  can work out; keep what only you know.
- Related: [Context engineering](2025-06-25-context-engineering.md) and
  [Judge an agent as you would a junior intern](2024-12-14-would-you-hire-it-as-a-junior-intern.md).
