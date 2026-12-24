---
title: Arrange your work so that it needs almost no action from you
date: 2025-12-28
source: x
url: https://x.com/karpathy/status/2005353145128583447
also: [https://x.com/karpathy/status/2005421816110862601]
themes: [agentic-coding, agent-native-software]
summary: Aggressively JIT your work: look past the task at hand and cut the waiting and the actions that it still needs from you.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Arrange your work so that it needs almost no action from you

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-12-28-aggressively-jit-your-work.md>

Karpathy gave a short rule: aggressively JIT your work. The task at hand matters only a little. What
matters more is how you could have added almost no latency and taken almost no actions yourself. He
calls it digital Factorio time, a reference to a game about automating factory chains. Our reading:
each tool you connect to the agent removes one manual hand-off from the loop.

## Apply

- Our reading: list the manual steps you repeat in a task (check a log, query a table, deploy). Make a skill or CLI for each.
- Our reading: give the agent scoped credentials for those tools so it can act without you.
- Measure a task by how many times it waits for you. Reduce that number.

## Context

- A short post of 2025-12-28. Asked for an example, he answered with a day in which Claude ran his experiments while he stayed in the loop and corrected it: see
  [Let the agent run experiments and keep a results log](2025-12-28-agent-runs-experiments-and-keeps-a-log.md).
  Our reading: the tools named here are our examples.
- Related: [learn the new programmable layer](2025-12-26-learn-the-new-programmable-layer.md).
