---
title: Have the model transcribe an image before you ask about it
date: 2025-02-27
source: talk
url: https://www.youtube.com/watch?v=EWvNQjAaOHw
also: []
themes: [context-and-prompting, verification]
summary: Ask for the text or table in a picture first, check it against the picture, then ask your question; the model may misread what it sees.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Have the model transcribe an image before you ask about it

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-02-27-transcribe-the-image-first.md>

Karpathy is not sure that a model reads a picture correctly. So he works in two steps when he can.
First he asks for the content of the picture as text or as a table, and checks that the values are
right. Then he asks his questions about that text. In the video he does this with the ingredient
label of a supplement, and he checks the values the same way for screenshots of his blood test,
added one part at a time. A saved prompt of his has the same order: first read the subtitle in a
TV screenshot as text, then translate it, then explain each word. With a formula from a paper he
also asked for the text first, because text can be copied into the next question.

## In his words

> "And so I like to do it in two steps whenever possible."
> — Andrej Karpathy, 2025-02-27

## Apply

- Send the screenshot with: "Write out everything in this image as a table. Do not interpret it yet."
- Compare the table with the picture, numbers first. Correct it. Only then ask what it means.
- For a long document, add it in parts and check each part before the next one.
- In a saved prompt or a pipeline, make reading the image step 1 with its own output, and keep the
  question for step 2.
- Our reading: do the same with a chart, a scanned table or a screenshot of an error before an agent acts on it.

## Context

- From *How I use LLMs* (2025-02-27), in the part on image input, and from the instructions of a custom GPT that he shows.
- For health results he calls the answer a first draft to take to a doctor. See
  [Treat LLM output as a first draft](2025-02-27-llm-output-is-a-first-draft.md).
- Models read images better now than in early 2025. A later case of a model that saw what it expected:
  [When the prior overwhelms the likelihood](2025-06-11-when-the-prior-overwhelms-the-likelihood.md).
- Related: [Give examples in prompts](2025-02-27-few-shot-prompts-and-saved-instructions.md).
