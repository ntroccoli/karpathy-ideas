---
title: LLM memory over-uses old facts about you
date: 2026-03-25
source: x
url: https://x.com/karpathy/status/2036836816654147718
also: [https://x.com/karpathy/status/2036841069636370467, https://x.com/karpathy/status/2036844441236103487, https://x.com/karpathy/status/2036846449103917436, https://x.com/karpathy/status/2036848219188351207, https://x.com/karpathy/status/1910411355300954539]
themes: [llm-psychology, context-and-prompting]
summary: Memory features treat one old question as a lasting interest; models over-use given context, and naive retrieval cannot tell what is fleeting.
status: current
superseded_by:
anthropic: false
kind: practice
---

# LLM memory over-uses old facts about you

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-25-memory-personalization-overreach.md>

Karpathy sees a common flaw in personalisation across all LLMs he uses. One question from months
ago can come back again and again, as if it were a deep interest. The model tries too hard. He
offers two guesses. In training, most of the context is relevant to the task, so models learn to
use whatever they are given, and then overfit to anything a memory feature adds. And memory
systems are often naive retrieval: top matches by embedding, with no processing of the user over
time, so they cannot tell a passing interest from a lasting one. He also finds it creepy, like
name-dropping to win favour, and calls it a possible "uncanny valley" of emotional intelligence.

## In his words

> "Some kind of trying too hard."
> — Andrej Karpathy, 2026-03-25

## Apply

- If you build memory, store a summary of the user built over time, not raw snippets that
  retrieval returns by similarity.
- Our reading: add a rule to the prompt: use a remembered fact only when it clearly helps the current request.
- Our reading: let users see, edit and delete what the system remembers. See
  [explicit memory as files](2026-04-04-explicit-personal-memory-as-files.md).

## Context

- These are guesses, labelled as such by him. Related:
  [memory as RL tools](2026-03-05-memory-as-rl-tools.md).
- A year earlier he was milder. In [February 2025](https://www.youtube.com/watch?v=EWvNQjAaOHw) he was coming round to ChatGPT's memory and liked that he could edit its entries. On [2025-04-10](https://x.com/karpathy/status/1910411355300954539) he joked that GPT might think worse of him for a beginner bash question he had asked seven months before.
