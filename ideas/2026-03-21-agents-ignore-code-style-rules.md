---
title: Agents bloat code and ignore style rules in AGENTS.md
date: 2026-03-21
source: x
url: https://x.com/karpathy/status/2035173492447224237
also: [https://x.com/karpathy/status/1875189497551339799, https://x.com/karpathy/status/2019851952033771710]
themes: [agentic-coding, llm-psychology]
summary: Coding agents copy-paste, bloat abstractions and skip style rules; hooks or review may be needed because AGENTS.md alone does not enforce them.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Agents bloat code and ignore style rules in AGENTS.md

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-21-agents-ignore-code-style-rules.md>

Karpathy is not happy with agent code quality. Agents add needless abstractions, write code with
poor aesthetics and copy-paste blocks. They also do not follow style rules in AGENTS.md. His
example is a rule that each line does one thing and uses named intermediate variables. The agent
still writes dense lines that call two functions and index the result. He says hooks or slash
commands could clean this up, but he mostly stopped fighting it and moved on. On using an LLM as a
judge for soft rewards, he sees long-term risk from reward hacking, but says the easy gains are
not yet taken.

## In his words

> "I think agents bloat abstractions, have poor code aesthetics"
> — Andrej Karpathy, 2026-03-21

## Apply

- Our reading: put hard rules in a check the agent must pass (linter, formatter, test), not only in prose.
- Add a hook or a final "simplify" pass that asks the agent to remove duplication it created.
- Review diffs for copy-pasted blocks. Ask the agent to extract them before you merge.
- When the work is done, ask in a separate step: "List every place where this diff breaks our rules file." Then have
  the agent fix them. He found that it ignores the rules while it writes, but names the violations correctly when asked.

## Context

- A reply after his No Priors podcast. It is a counterweight to the strong results he reported
  with [autoresearch](2026-03-07-autoresearch-loop.md): verifiable goals work, taste does not.
- In January 2025 he noted that when you ask an LLM again and again to improve its code, it adds bloat, misses simple algorithmic wins and adds heavy optimisations too early.
- In February 2026 he described the same with Opus and CLAUDE.md, and said that he is probably meant to use a
  clean-up command for it.
