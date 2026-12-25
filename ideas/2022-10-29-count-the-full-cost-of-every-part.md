---
title: Count the full cost of a part before you add it
date: 2022-10-29
source: talk
url: https://www.youtube.com/watch?v=cdiD-9MMpb0
also: []
themes: [security-and-dependencies, agentic-coding]
summary: An extra part brings upkeep, noise and lost focus: compare with and without it, and remove even an existing one whose gain is not worth its full cost.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Count the full cost of a part before you add it

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2022-10-29-count-the-full-cost-of-every-part.md>

Asked whether removing radar made Tesla's vision problem harder, Karpathy said the question is
framed wrongly. An extra sensor seems to be an asset. Over the whole product it can be a
liability. Someone must buy it, install it, calibrate it, write its firmware and replace it. Its
versions change, so the data gets a new column and a new source of noise. It also takes attention
from the part that matters most. An engineer who only improves one network does not see these
costs. His team compared results with and without the sensor, and the difference was not large,
so it went. He credits Elon Musk with the habit of removing parts. He said the same of
high-precision maps: a huge dependency that spreads the team thin.

## Apply

- Before you add a part, list what it costs outside your own task: setup, upkeep, versions, failure
  cases, and the attention it takes.
- Run with and without it on the same test. If the difference is small, leave it out.
- Our reading: do the same with what an agent loads: an MCP server, a skill, a plugin, a second data
  source. Each one adds text, choices and failure modes to every session.
- Look again at parts you already have. Ask of each one: do we really need it?

## Context

- Lex Fridman Podcast #333, October 2022, soon after he left Tesla. The case is car sensors. The
  use for agent tools is ours.
- He argues this for one product. He does not say that more inputs never help.
- Related: [Rethink dependencies after supply chain attacks](2026-03-24-rethink-dependencies-supply-chain.md),
  [Measure a project's weight with its lockfile](2025-10-14-count-dependencies-with-the-lockfile.md) and
  [One big neural net](2025-11-12-one-neural-net-replaces-the-handwritten-stack.md).
