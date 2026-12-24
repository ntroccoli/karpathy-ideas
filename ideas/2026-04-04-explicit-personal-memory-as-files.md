---
title: Personal AI memory should be plain files you own
date: 2026-04-04
source: x
url: https://x.com/karpathy/status/2040572272944324650
also: []
themes: [knowledge-management, agent-native-software]
summary: A wiki of plain files that an LLM builds about you beats hidden provider memory: you can inspect it, own it, use any tools and any model.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Personal AI memory should be plain files you own

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-04-04-explicit-personal-memory-as-files.md>

Farza built a personal wiki of 400 articles from his diary, notes and messages. Karpathy used it
as an example of a better way to personalise AI than the usual promise that the AI improves with use. He gives four reasons. It is explicit: you can see what the AI knows and does not
know. It is yours: the data stays on your computer, not locked in a provider. It follows "file
over app": plain markdown and images work with any tool, and agents can use the whole Unix
toolkit on them. It is bring-your-own-AI: Claude, Codex or an open model can all plug in, and you
could finetune a model on the wiki. He admits this takes some file management, and says agent
skill is a core skill of this century.

## In his words

> "Use whatever AI you want over it, keep the AI companies on their toes!"
> — Andrej Karpathy, 2026-04-04

## Apply

- Keep what your AI should know about you in a folder of markdown files, not only in a vendor's
  memory feature.
- Ask the agent to build and maintain it from your notes, then read it and correct errors.
- Keep the files in git or a synced folder, so any tool or model can use them.

## Context

- Follows his [knowledge bases](2026-04-02-llm-knowledge-bases.md) post. It answers the flaws in
  [LLM memory](2026-03-25-memory-personalization-overreach.md).
