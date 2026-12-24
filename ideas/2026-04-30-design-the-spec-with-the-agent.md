---
title: Design a detailed spec with the agent, and own its top level
date: 2026-04-30
source: blog
url: https://karpathy.bearblog.dev/sequoia-ascent-2026/
also: [https://www.youtube.com/watch?v=96jN2OCOfLs]
themes: [agentic-coding, context-and-prompting]
summary: Work out a detailed spec with your agent, perhaps as the docs; you own the main decisions and what must always hold, and agents fill in the rest.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Design a detailed spec with the agent, and own its top level

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-04-30-design-the-spec-with-the-agent.md>

Asked which human skill gains value, Karpathy says people must be in charge of the spec and the
plan. He finds plan mode useful but too narrow. The more general habit is to design a very
detailed spec together with the agent. The spec may simply be the docs, and the agents write
them. You keep the oversight and the top-level categories, and the agents do the work below. You
no longer need to remember API details, such as the argument names of a tensor library. You do
need to know what happens underneath, for example when two tensors share memory and when data is
copied. And you must state the rules that hold the design together. His own agent matched
payments to users by email address; the rule it needed was one persistent user ID for everything.

## Apply

- Before a large task, ask the agent to draft the spec as documentation: the parts, the data, the
  rules that must always hold. Decide the top level yourself.
- Write the invariants as plain sentences, for example: "Every payment is tied to our user ID, never to an email."
- Leave the details you would look up (argument names, options) to the agent. Keep the concepts under them.
- Our reading: keep the spec in the repo and have the agent update it in the same change as the code, so that it stays the docs.

## Context

- Sequoia AI Ascent 2026, on stage with Stephanie Zhan. The blog post holds an LLM-cleaned
  transcript that he read and published. He gives the approach in a few sentences, not as a tested recipe.
- He says taste and judgment stay with people for now, probably because training does not reward them,
  and that nothing fundamental stops models from improving there.
- Related: [Give agents success criteria, not steps](2026-01-26-success-criteria-not-steps.md) (which records his remark on spec-driven work),
  [Agentic engineering](2026-02-04-agentic-engineering-vs-vibe-coding.md) and
  [Understanding is the bottleneck](2026-03-31-understanding-is-the-bottleneck.md).
