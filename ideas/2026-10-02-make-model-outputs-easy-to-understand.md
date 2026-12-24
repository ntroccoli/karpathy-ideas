---
title: Make model output easier to understand, from STE to video
date: 2026-10-02
source: x
url: https://x.com/karpathy/status/2105819303471976479
also: []
themes: [output-and-reading, learning-and-education]
summary: To follow what LLMs produce, ask for controlled English, then diagrams, then HTML pages, then custom explainer videos, each easier to take in.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Make model output easier to understand, from STE to video

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-10-02-make-model-outputs-easy-to-understand.md>

As agents do more work, people will spend more time understanding what models produce. Karpathy
gives four formats, each better than the one before. First, writing: ask the model to explain
something in ASD-STE100, a controlled English made for aircraft maintenance manuals. Its strict
rules give clean text. The spec is very strict, so he sometimes asks for a rough 80% match.
Second, diagrams instead of prose. Third, HTML for interactive pages with animation. Fourth, and
the one he is most hopeful about, custom explainer videos on any topic, for example in the style
of 3Blue1Brown, with narration from a speech API. He says this is starting to work.

## Apply

- Add to a prompt: "Explain in ASD-STE100, about 80% strict."
- If the model does not know the standard, give it the rules on the sheet he attached: at most 20 words in an
  instruction and 25 in a description; at most six sentences and one topic per paragraph; one instruction per sentence;
  at most three nouns in a row; one fixed word for each thing; active voice; simple tenses.
- When a text answer is dense, ask for a diagram or a one-page infographic instead. The sheet he attached is a
  pattern for any subject, with six parts: the structure as a tree, an example with labels, a table of what is
  allowed and what is not, sample entries, the limits as bars on a scale, and the history as a line.
- Ask for "HTML" for anything with several parts, such as a comparison or a walkthrough.
- For a topic you must learn, ask for the finished video, not only for a script: the style (he names 3Blue1Brown),
  the subject, and a voice from a speech service. He adds that the agent can look for a free voice that runs on
  your own computer. Our reading: ask for the script first, correct the facts in it, and then let it make the film.
- For an animation, give the agent all the documentation of a free animation library. He once made one with
  Manim in this way, without reading the documentation himself.

## Context

- The post drew a large audience. Some experienced users answered that they had used these
  tricks for a year. He replied that most people now paying attention started in the last year.
- The Manim story is from his [talk of 2025-06-17](https://www.youtube.com/watch?v=LCEmiRjPEtQ).
- Builds on [Text chat is the terminal era](2025-03-31-text-chat-is-the-terminal-era.md). The
  second half of the same post is [Oversight, and software made to be thrown away](2026-10-02-oversight-and-discardable-software.md).
