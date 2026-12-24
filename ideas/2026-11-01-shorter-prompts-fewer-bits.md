---
title: With strong models, write shorter prompts
date: 2026-11-01
source: hn
url: https://news.ycombinator.com/item?id=50323111
also: [https://news.ycombinator.com/item?id=50322851, https://news.ycombinator.com/item?id=50322315]
themes: [context-and-prompting]
summary: Strong models get the point from fewer words, and too many requirements can hold the model below what it would do on its own.
status: current
superseded_by:
anthropic: true
kind: practice
---

# With strong models, write shorter prompts

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-11-01-shorter-prompts-fewer-bits.md>

Karpathy says his prompts are shrinking and getting blunter, because the model understands the
intent from fewer words. He now fears giving too much detail. A long list of requirements can
confine the model to a worse answer than the one it would have found alone. So he sees the
prompting approach moving toward fewer bits, given at the right moment. He is unsure whether to
make a video about it, because his own best practices look so simple that he finds them
embarrassing.

## Apply

- Start with the goal and the check, in a few lines. Add detail only where the output goes wrong.
- Our reading: remove requirements that only restate what a good engineer would do anyway.
  Keep the ones specific to this project, which a good engineer could not guess.
- When the model drifts, add one targeted line instead of a long rewrite.
- Our reading: keep fuller instructions for smaller or older models. Shorten a prompt file per model, and check the
  result.

## Context

- A Hacker News reply of 2026-11-01 in the thread on HackerTube, an app he built by talking to Claude.
- He speaks of strong models and names none in this reply. About an hour earlier in the same thread, a reader
  concluded that a more relaxed way of prompting may be better. He answered that he trusts that only with the
  newest models of the time (Opus 5.5 or later).
- His example: to harden his server he sometimes types a few words, such as "check recent cyber stuff", and the model
  sends out subagents.
- Compare [Success criteria, not steps](2026-01-26-success-criteria-not-steps.md), and the case
  where more context helps: [rambling into voice mode](2026-07-21-ramble-session-with-voice.md).
