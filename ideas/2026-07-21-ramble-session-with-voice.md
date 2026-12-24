---
title: Give the LLM more context by rambling into voice mode
date: 2026-07-21
source: x
url: https://x.com/karpathy/status/2079610838143623371
also: [https://www.youtube.com/watch?v=EWvNQjAaOHw]
themes: [context-and-prompting]
summary: When you are too lazy to type enough context, ramble by voice for ten minutes; the model restates your tangle more cleanly than you said it.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Give the LLM more context by rambling into voice mode

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-07-21-ramble-session-with-voice.md>

Sometimes the model needs more information about your goal, but typing it is a chore. Karpathy
then switches to voice and talks for about ten minutes with no structure at all. He may say at the
start that this is speech recognition, so the model expects typos. He may also turn it into a short
interview over a few turns. He finds that models reconstruct long, incoherent rambling well, and
their echo of your thoughts is often cleaner than the original. The result is a better shared
picture of the task, so you correct less from then on.

## Apply

- Use `/voice` in Claude Code, or a dictation app that works in every program, when a task needs a lot of
  background. Bind the app to one key that starts and stops it, as he does.
- Type product and library names, or fix them before you send. They are often transcribed wrong.
- Start with a line such as "This is speech recognition, so ignore typos."
- Ask the model to restate your goal and list open questions before it starts to work.
- Our reading: save it as a command. It takes the raw speech, writes a one-page brief (goal, what matters, limits, what
  done looks like), lists what you left open or said twice in two ways, and asks at most five questions.
- Fix the restated goal once, then continue. This costs less than many small corrections later.

## Context

- The opposite case is [Fewer bits, administered just right](2026-11-01-shorter-prompts-fewer-bits.md).
  Both aim at the same thing: the model must understand what you mean.
- The everyday form is older. In [*How I use LLMs*](https://www.youtube.com/watch?v=EWvNQjAaOHw) (2025-02-27) he
  spoke about half of his queries on a computer and about 80% on the phone. He turns speech into text
  first. The modes where the model itself hears and speaks are another thing: in his test ChatGPT's
  refused a lot, while Grok's did not.
