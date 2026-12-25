---
title: Cut options until a reader can tell which code runs
date: 2024-07-10
source: x
url: https://x.com/karpathy/status/1811140282559385758
also: [https://x.com/karpathy/status/1811149040211677421, https://x.com/karpathy/status/1926812469810368669]
themes: [agentic-coding]
summary: Dozens of options hide which code runs, and most paths are dead or not advised; one argument set wrongly can worsen results a little with no error.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Cut options until a reader can tell which code runs

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2024-07-10-if-then-else-monster.md>

Karpathy describes a common monster: a bloated function that takes dozens of keyword arguments.
When you read it, you cannot tell which code runs, because the options multiply and no person can
follow all the combinations. Most of the paths are deprecated, unsupported or not advisable. In a
reply he joked that such a function will soon be a programming language of its own, with the options as its code.

In May 2025 he named a second cost. Someone found that a library setting had silently
narrowed the results of their training runs. Karpathy called it the horror genre of deep learning: one argument is not set
right, nothing fails, and the results are only a little worse.

## In his words

> "the cross-product of all the configurations is beyond human comprehension"
> — Andrej Karpathy, 2024-07-10

## Apply

Our reading: all steps below go further than the idea itself.

- Ask an agent to list the options of your largest functions, and for each one the callers that set it to
  something other than the default. Remove the options that no caller sets.
- In review, stop a change that adds a flag or a fallback path "for compatibility" when nothing uses the old path.
- When two uses need different behaviour, prefer two short functions to one function with a switch.
- Print the full set of options in use at the start of each run, and make an unknown or conflicting option an error.

## Context

- Posts of 2024-07-10 and a reply of 2025-05-26. Both speak of machine learning libraries.
- His later answers to the same problem: one dial that sets the rest
  ([Keep the codebase minimal and forkable](2025-10-13-nanochat-one-dial-minimal-fork.md)) and skills that edit the code instead of options
  ([Configure software with skills](2026-02-20-config-via-skills-forkable-repo.md)).
- Related: [Cognitive load is what matters](2024-12-25-cognitive-load-is-what-matters.md),
  [Models write over-defensive error handling](2025-10-08-models-over-defensive-about-exceptions.md) and
  [Agents bloat code](2026-03-21-agents-ignore-code-style-rules.md).
