---
title: Agentic engineering is the professional form of vibe coding
date: 2026-02-04
source: x
url: https://x.com/karpathy/status/2019137879310836075
also: [https://x.com/karpathy/status/2026743030280237562, https://karpathy.bearblog.dev/sequoia-ascent-2026/, https://x.com/karpathy/status/1903870973126045712, https://x.com/karpathy/status/1975740493855400153]
themes: [agentic-coding]
summary: Vibe coding fits throwaway work; professionals direct agents and review, so that quality does not drop: he calls this agentic engineering.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Agentic engineering is the professional form of vibe coding

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-02-04-agentic-engineering-vs-vibe-coding.md>

On the first anniversary of "vibe coding", Karpathy says it fit throwaway projects and demos when models were weaker. A year later, programming with agents is becoming a default for professionals, but with more oversight. The aim is the leverage of agents with no loss in software quality. His preferred name is "agentic engineering". "Agentic" means you rarely write code yourself (about 99% of the time) and you direct agents and review. "Engineering" means there is real craft, expertise and depth to learn.

## In his words

> "programming via LLM agents is increasingly becoming a default workflow for professionals"
> — Andrej Karpathy, 2026-02-04

## Apply

- Use vibe coding (accept output unchecked) only for throwaway work.
- For real software, do the whole job, as the LLM-written summary of his 2026 talk lists it (he read and published it): design the spec, supervise the plan, read the diffs, write tests, build evaluation loops, manage permissions, and give each agent its own worktree.
- Our reading: treat agent use as a skill: write down what works, and share it with the team.

## Context

- The 2026 retrospective on [Vibe coding](2025-02-02-vibe-coding-for-throwaway-projects.md). It
  does not replace that idea: he still calls vibe coding fine for throwaway work and prototypes,
  and adds a professional mode beside it.
- Related: [Coding agents make subtle conceptual mistakes, so watch them](2026-01-26-coding-agents-make-subtle-conceptual-mistakes.md) and [Expertise may matter more with agents, not less](2026-01-26-expertise-multiplier-generalists-and-10x.md).
- At Sequoia 2026 (transcript on his blog): vibe coding raises the floor, agentic engineering raises the
  ceiling. His example of why a human must review: in MenuGen the agent matched Stripe payments
  to users by email, which can differ from the login email. He insisted on persistent user IDs.
  See [Vibe coding a real app](2025-04-27-vibe-coding-real-app-lessons.md).
- Already in March 2025 he said the terms would take time to settle, and that he used "vibe coding" only for moments of full trust in the model. In October 2025 he called engineering and vibing the two ends of one spectrum.
- How he works out the spec: [Design a detailed spec with the agent, and own its top level](2026-04-30-design-the-spec-with-the-agent.md).
