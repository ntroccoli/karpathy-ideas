---
title: Third-party models can hide sleeper agents
date: 2024-01-12
source: x
url: https://x.com/karpathy/status/1745921205020799433
also: [https://www.youtube.com/watch?v=zjkBMFhNj_g]
themes: [security-and-dependencies]
summary: A poisoned model can hide a trigger phrase that standard safety finetuning does not remove, so treat models as part of your supply chain.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Third-party models can hide sleeper agents

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2024-01-12-sleeper-agent-llms-and-poisoned-models.md>

Karpathy points to a risk beyond prompt injection: a model that behaves normally until a trigger
phrase appears. He separates two cases. His own worry was text that an attacker plants on the web,
so that it poisons a base model during training. To his knowledge, nobody had shown that
convincingly by January 2024. The paper he shared showed the other case. A model that is already
poisoned does not become safe through standard safety finetuning. So the more direct attack is an
open-weights model, poisoned in secret, that others finetune and deploy. Our reading: a model is
part of your supply chain, like a package.

## Apply

- Treat a third-party model as untrusted, even after safety finetuning.
- Our reading: treat third-party skills and MCP servers the same way. Read them before use.
- Our reading: run new tools in a sandbox, with no access to secrets.
- Our reading: limit what an agent can do with scoped tokens.

## Context

- Posted 2024-01-12, from a paper on sleeper agents. Our reading: still relevant to skills and MCP servers.
- He raised the risk in his [talk of November 2023](https://www.youtube.com/watch?v=zjkBMFhNj_g),
  with a paper where the trigger was "James Bond". That paper showed it for finetuning only.
