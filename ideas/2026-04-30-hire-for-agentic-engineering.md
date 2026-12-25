---
title: Test candidates on building and securing a project with agents
date: 2026-04-30
source: blog
url: https://karpathy.bearblog.dev/sequoia-ascent-2026/
also: [https://www.youtube.com/watch?v=96jN2OCOfLs]
themes: [ai-progress, agentic-coding]
summary: Instead of coding puzzles, have people build a big project with agents and make it safe, then set other agents to break it; they should fail.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Test candidates on building and securing a project with agents

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-04-30-hire-for-agentic-engineering.md>

If agentic engineering is the new core skill, interviews should test it. Karpathy finds coding
puzzles a poor match now. He suggests a different task: for example, build a copy of Twitter
that agents use, get it to a high and safe standard, and let agents simulate activity on it. Then ten Codex agents try to
break it, and they should fail. He would watch
people build a bigger project with the tools they use. The LLM-written summary of the talk lists what this
tests: splitting work for agents, useful specs, quality at speed, review of generated work, and
hardening a system. He expects the "10x engineer" gap to widen for people who are very good at this.

## Apply

- Our reading: give candidates a multi-hour project, a free choice of agent tools, and a deployment target.
- Our reading: score the spec, the review notes, the tests and the security result, not only the final app.
- Run a red-team agent against the result and ask the candidate to fix what it finds.
- Our reading: ask them to explain a design choice the agent made and why they kept or changed it.

## Context

- It follows from
  [Vibe coding raises the floor; agentic engineering raises the ceiling](2026-02-04-agentic-engineering-vs-vibe-coding.md).
- Source: the transcript of his Sequoia Ascent 2026 talk, cleaned by an LLM. He published it on his blog on
  2026-04-30 after an LLM-written summary, and read both.
