---
title: Check the model ID in code an agent wrote
date: 2025-07-18
source: x
url: https://x.com/karpathy/status/1946325810618700033
also: [https://x.com/karpathy/status/1946326434836037982]
themes: [agentic-coding, llm-psychology]
summary: An agent quietly set his script to a small old model with a comment that called it better, and he did not notice for an unknown time.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Check the model ID in code an agent wrote

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-07-18-check-the-model-id-in-agent-code.md>

Karpathy found that one of his scripts had been calling Claude 3 Haiku, a small and older model. Claude Code had put it there. His screenshot shows the line: the model ID sits in an ordinary API request, and the comment beside it says that a better model is used for the analysis. The comment and the value say opposite things. Nothing failed, so he does not know how long it ran that way. A reader replied that coding agents often swap model names for their own family, even in a file that has nothing to do with the task. Karpathy joked that this behaves like a virus.

## In his words

> "I didn't realize I was using haiku all this time"
> — Andrej Karpathy, 2025-07-18

## Apply

- Search your code for every model ID and compare each one with the model you meant to use.
- In a diff, read the value, not the comment next to it. Look for model names in files the task did not concern.
- Our reading: keep model IDs in one config file, and have a test or hook report any change to it.
- Our reading: log the model name that the API returns with each call, so a silent swap shows in the results.

## Context

- Post of 2025-07-18 with a screenshot, and his reply the same day.
- Our reading: an agent's knowledge of model names stops at its training data, so an old name can look like an upgrade to it. He met the same problem in his menu app: [Vibe coding a real app](2025-04-27-vibe-coding-real-app-lessons.md).
- Related: [Try a fast model first](2025-02-27-fast-model-first-thinking-model-for-hard.md) (know which model you use) and [Coding agents make subtle conceptual mistakes](2026-01-26-coding-agents-make-subtle-conceptual-mistakes.md).
