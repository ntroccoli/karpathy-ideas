---
title: Use an LLM to grade past predictions with hindsight
date: 2025-12-10
source: github
url: https://github.com/karpathy/hn-time-capsule
also: [https://karpathy.bearblog.dev/auto-grade-hn/, https://x.com/karpathy/status/1998803709468487877]
themes: [ai-progress, agentic-coding]
summary: A pipeline pulls the Hacker News front page from ten years ago, has an LLM judge each discussion in hindsight, and grades each commenter.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Use an LLM to grade past predictions with hindsight

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-12-10-llm-hindsight-grading-hn.md>

hn-time-capsule fetches the Hacker News front page from exactly ten years earlier, with each article
and its comment tree. For each thread, an LLM writes what actually happened, names the most
prescient and the most wrong commenters, and grades every commenter from A+ to F. The grades are
parsed and added up into a hall of fame. Karpathy gives two reasons. Looking back at old predictions
trains your own ability to predict. And LLMs can go through old human writing and turn it into
knowledge and insight. The pipeline has five stages (fetch, prompt, analyze, parse, render) that run
alone or together.

## In his words

> "LLMs automatically scouring human artifacts from the past and synthesizing them into knowledge and insights."
> — Andrej Karpathy, 2025-12-10

## Apply

- Try the task once by hand before you build. He pasted one article with its thread into a chat, saw
  that the analysis beat his own, and only then wrote the pipeline.
- Build a staged pipeline that saves each stage to files (prompt, response, parsed grades). You can
  re-run one stage and inspect each one.
- Test with a small `--limit` and a cheaper model before a full paid run.
- Give the prompt numbered sections, labelled verdicts ("most prescient"), an exact output format
  with an example, and the reason for it (a program will parse it).
- Ask also for a score from 0 to 10 for how interesting each item is in hindsight, so a reader knows
  where to start.
- His result is one page per day: on the left the list with a coloured score, on the right the chosen discussion
  with a coloured grade for each person.
- Our reading: point the same method at your own old notes, plans or decisions. For each one: what you expected,
  what happened, with the source, and a grade for the reasoning, not for the luck. End with the mistakes that
  come back. This works in a folder of text files, without a pipeline.

## Context

- Repository created 2025-12-10, 99% vibe coded with Opus 4.5 in a few hours. A related blog
  post is linked from the README.
- Related: [Treat small apps as disposable](2025-11-18-disposable-vibe-coded-apps.md).
- Size of the job: the 930 front-page threads of December 2015, about 3 hours to vibe code, about 1
  hour and 58 dollars to run.
