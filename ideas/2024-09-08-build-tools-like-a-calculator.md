---
title: Build tools like a pocket calculator, with no other master
date: 2024-09-08
source: blog
url: https://karpathy.bearblog.dev/i-love-calculator/
also: []
themes: [security-and-dependencies, agent-native-software]
summary: A calculator needs no account, network, update or subscription and works for its owner alone; he holds it up as an ideal for software.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Build tools like a pocket calculator, with no other master

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2024-09-08-build-tools-like-a-calculator.md>

Karpathy praises the pocket calculator as a philosophy of technology. You buy it once and it is
yours. It has almost no dependencies: light or a battery is enough. It needs no account, no network,
no location, no updates and no subscription, it collects nothing, and it cannot break when a server
goes down. He compares it with an air monitor that would not show a reading before he made an
account, installed an app and shared his location. He explains the drift with a small model:
companies optimise shareholder value within the limits of regulation. Users can push back with
their purchases. Developers can add a third term, ideology, that pulls the result toward tools that
serve their owner. He does not expect every product to get there; it is an ideal to approach.

## In his words

> "It has no other master. It just does the thing. It is perfect."
> — Andrej Karpathy, 2024-09-08

## Apply

- Before you ship a tool, list what it needs to do its job: account, network, server, telemetry,
  updates. Remove each one that the job itself does not need.
- Ask what still works in ten years if you stop paying for the server.
- When you buy a device or an app, check whether it works with no account and offline.
- Our reading: give the same rule to a coding agent. Ask for one local file with no build step, no
  sign-in and no external calls, unless the task needs them.

## Context

- Written in 2024, before "vibe coding". Our reading: agents now make such small private tools cheap
  to build; see [Code is now free, custom and disposable](2025-12-19-code-is-free-and-ephemeral.md).
- HackerTube follows part of the pattern, with no accounts and its state kept in the browser:
  [Build a bespoke app in a weekend](2026-11-01-hackertube-weekend-app.md).
- Related: [Rethink dependencies after supply chain attacks](2026-03-24-rethink-dependencies-supply-chain.md) and
  [Personal AI memory should be plain files you own](2026-04-04-explicit-personal-memory-as-files.md).
