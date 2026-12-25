---
title: Let the agent run experiments and keep a results log
date: 2025-12-28
source: x
url: https://x.com/karpathy/status/2005421816110862601
also: []
themes: [agentic-coding, verification]
summary: An agent debugs on toy examples with tests, runs and watches long jobs and keeps a table of every run; a human still judges design and errors.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Let the agent run experiments and keep a results log

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-12-28-agent-runs-experiments-and-keeps-a-log.md>

Karpathy reports a day in which Claude ran his nanochat experiments. It implemented ideas and
debugged them on toy examples. It wrote tests and made them fail, then pass. It launched training
runs and watched them by reading the end of the logs and pulling numbers from the experiment
tracker. It kept one markdown file of highlights and a second record of all runs and results, and
showed results in tables. It helped to profile the code, fixed slow parts and measured the gain. It
read every open pull request, sorted them by kind and priority, and made commits from some. He still
had to catch subtle mistakes, ideas it missed, and bloated or tightly coupled designs. So the agent
does the loop work, and the human keeps the design.

## Apply

- Ask a long-running session to keep two files: a table of every run with its result, and a short list of highlights.
- Review its design choices yourself, not only the numbers.
- Give it a way to check each run, such as a metric and a threshold.
- Our reading: before a long run, have the agent debug its code on a toy example and show a test
  that fails and then passes.
- Our reading: have it write the number it expects before each run. See
  [Say what number you expect before you run it](2024-06-09-say-what-you-expect-before-you-run-it.md).

## Context

- Posted 2025-12-28 about his nanochat experiments.
- Related: [success criteria, not steps](2026-01-26-success-criteria-not-steps.md).
