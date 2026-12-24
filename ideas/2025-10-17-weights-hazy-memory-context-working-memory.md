---
title: Weights are a hazy memory; the context window is working memory
date: 2025-10-17
source: talk
url: https://www.dwarkesh.com/p/andrej-karpathy
also: [https://www.youtube.com/watch?v=7xTGNNLPyMI]
themes: [context-and-prompting, llm-psychology]
summary: A model recalls training data vaguely but reads its context directly, so paste the source text instead of asking it to remember.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Weights are a hazy memory; the context window is working memory

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-10-17-weights-hazy-memory-context-working-memory.md>

Karpathy compares two kinds of knowledge in an LLM. What the model learned in training is
compressed hard: trillions of tokens in a few billion weights. So it is only a hazy recollection,
like something read a year ago. What sits in the context window is directly available, like
working memory. Ask about a book and you get roughly right answers. Paste the chapter and ask
again, and the answers improve a lot. But a new session starts from zero: nothing like sleep
moves what happened in the day's context into the weights.

## Apply

- Paste the source (chapter, API doc, file, log) into the prompt before asking about it, even when the
  model knows the work. Put a delimiter between your question and the text.
- For code questions, give the real files, not a description from memory.
- When an answer looks plausible but vague, suspect recall, and ask again with the text in context.
- Our reading: put stable facts the model must not get wrong in a file it reads at the start.

## Context

- Dwarkesh Patel interview, 2025-10-17. Related: [Cognitive core](2025-06-27-the-llm-cognitive-core.md).
- Earlier talk, same idea in other words: [LLMs are people spirits](2025-06-17-llms-are-people-spirits-with-deficits.md).
- First raised in [*Deep Dive into LLMs*](https://www.youtube.com/watch?v=7xTGNNLPyMI) (2025-02-05),
  with a chapter of Pride and Prejudice.
