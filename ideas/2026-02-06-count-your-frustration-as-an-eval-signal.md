---
title: Count your angry messages as an eval signal
date: 2026-02-06
source: x
url: https://x.com/karpathy/status/2019851952033771710
also: [https://x.com/karpathy/status/2074951886969725413]
themes: [verification, agentic-coding]
summary: How often you shout or swear at an agent may be a strong signal of how well a model or setup works; your session logs already hold it.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Count your angry messages as an eval signal

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-02-06-count-your-frustration-as-an-eval-signal.md>

While he listed what still went wrong with his coding agent, Karpathy noticed that he wrote to it in
capital letters a lot. He suggested that this could be a better measure for comparing two versions
than the survey question that pops up in the tool. Five months later another user compared two
frontier models with a "swear meter" over their own session logs. Karpathy liked it and called it
probably a strong eval signal. Our reading: the attraction is that nobody has to rate anything. The
signal comes from real work, at the moment something fails.

## In his words

> "this could actually be a really good metric for A/B testing"
> — Andrej Karpathy, 2026-02-06

## Apply

- Search your own messages in the agent's local session logs for swear words and for words in capitals
  (Peter Gostev's method; the capitals are Karpathy's).
- Our reading: divide the hits by the number of your messages, per model or per setup, so that busy weeks compare
  fairly with quiet ones.
- Look at the hits before you count them. The swear meter first searches for keywords, and then the agent
  inspects the matches and adapts the word list to how you write.
- Our reading: read what the agent did just before each hit. The causes that repeat are your list of what to fix.
- Our reading: compare the rate before and after you change an instruction file or a model, on similar work.

## Context

- Two replies: 2026-02-06, about nanochat work with Opus, and 2026-07-08, to Peter Gostev, whose tool is
  public as `petergpt/codex-swear-meter`. Karpathy did not report a measurement of his own.
- Related: [Public benchmarks are gameable, so keep your own evals](2025-11-18-go-talk-to-the-model-private-evals.md) and
  [Coding agents make subtle conceptual mistakes](2026-01-26-coding-agents-make-subtle-conceptual-mistakes.md).
