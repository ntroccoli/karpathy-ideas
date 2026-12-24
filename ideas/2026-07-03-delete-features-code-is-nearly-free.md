---
title: Delete features on purpose, because an LLM can add them back
date: 2026-07-03
source: github
url: https://github.com/karpathy/nanochat/commit/da32e1d
also: [https://github.com/karpathy/nanochat/commit/f10bd75, https://github.com/karpathy/nanochat/commit/950a1dc, https://github.com/karpathy/nanochat/commit/4186540, https://github.com/karpathy/nanochat/commit/a5a3a33, https://github.com/karpathy/nanochat/commit/a9d0a86]
themes: [agentic-coding, security-and-dependencies]
summary: In two days he cut the web UI, the report generator, demo tasks and heavy packages from nanochat; whoever wants a feature can ask an LLM for it.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Delete features on purpose, because an LLM can add them back

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-07-03-delete-features-code-is-nearly-free.md>

On 2 and 3 July 2026 Karpathy cleaned nanochat by deletion. The web chat interface went, about a
thousand lines. So did the report generator, which he now calls a bad idea that only bloats the
code, and the "cute" demo tasks. He removed three Hugging Face packages and wrote a short stand-in for
the part he still needed. He also merged two versions of the optimizer into one, after a bug: he had
changed one copy and not the other. His reason turns the usual argument for features around. Code is
almost free now, so a feature that some users want need not live in the shared repository. Each user
can have an LLM add it to their own copy, and the core stays small and easy to fork.

## In his words

> "code is ~free now, if you want UI get your favorite LLM to add it."
> — Andrej Karpathy, 2026-07-03

## Apply

- Plan a deletion pass. For each feature ask: does the main purpose of this project need it? If not,
  delete it, and say in the commit how many lines went.
- Our reading: ask your agent for the list first: features outside the main purpose, code that exists twice, and
  packages used for one small job.
- Merge duplicated implementations before you change them again.
- When you replace a package, check that the new code gives the same result. His stand-in returns the data in
  exactly the same order.
- Our reading: run the tests before and after each deletion, one feature per commit, so that you can
  restore any of them.

## Context

- Seven commits removed about 4,000 lines and added about 330. The report and two of the demo
  tasks came from his own earlier guides, so he deleted his own past choices.
- Same stance for whole apps: [Treat small apps as disposable](2025-11-18-disposable-vibe-coded-apps.md), and for
  configuration: [Configure software with skills](2026-02-20-config-via-skills-forkable-repo.md).
- Related: [Keep the codebase minimal and forkable, with one dial](2025-10-13-nanochat-one-dial-minimal-fork.md),
  [Rip out functionality with agents](2026-02-11-rip-out-functionality-with-agents.md) and
  [Write small, modular, copy-paste code like bacteria do](2025-07-05-write-code-like-bacteria.md).
