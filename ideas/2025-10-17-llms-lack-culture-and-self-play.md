---
title: LLMs still lack culture and self-play
date: 2025-10-17
source: talk
url: https://www.dwarkesh.com/p/andrej-karpathy
also: [https://x.com/karpathy/status/1981165079090647493]
themes: [research-and-training, agent-native-software]
summary: He wants models to grow notes for their own later use and to pose harder problems for each other: two multi-agent ideas not yet made to work.
status: current
superseded_by:
anthropic: false
kind: view
---

# LLMs still lack culture and self-play

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-10-17-llms-lack-culture-and-self-play.md>

Karpathy names two powerful multi-agent ideas that nobody has made work. The first is culture: a
growing store of knowledge that LLMs write for their own use. The simple form is a large
scratchpad the model edits while it works. He asks why one LLM cannot write a book for other LLMs
to read. The second is self-play, as in AlphaGo: one model makes harder and harder problems for
another to solve. He says today's agents still feel like savant children. They have perfect memory
but cannot yet build culture. He sees organisations of agents as part of the same gap.

## Apply

- Give your agent a notes file that it updates as it learns the repo, and have it read that file
  at the start of each session.
- Let one agent write tasks or tests and another solve them, then compare results.
- Treat these as experiments. He says no one has shown convincing results.

## Context

- Dwarkesh Patel interview, 2025-10-17. Our reading: the notes-file practice in coding agents
  (project instruction files, memory files) is a simple form of the scratchpad he describes.
- Related: [Reinforcement learning sucks supervision through a straw](2025-10-17-rl-supervision-through-a-straw.md).
- When a reader listed papers on LLM self-play, he clarified: he meant that it has not yet become a
  new stage in how frontier models are trained.
