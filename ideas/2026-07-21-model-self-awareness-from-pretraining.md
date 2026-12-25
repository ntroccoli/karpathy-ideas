---
title: Model self-knowledge comes from text about models
date: 2026-07-21
source: x
url: https://x.com/karpathy/status/2079645572047548608
also: [https://x.com/karpathy/status/1874656428733899128]
themes: [llm-psychology]
summary: Models know themselves from text about models: they misjudge how long work takes, yet now understand being told their context will be compacted.
status: current
superseded_by:
anthropic: false
kind: view
---

# Model self-knowledge comes from text about models

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-07-21-model-self-awareness-from-pretraining.md>

Karpathy notes that a model's picture of itself builds up from pretraining on text in which people
talk about models. The picture is late and partial. For example, models still say a task "would
take a human team six months", which describes human speed, not theirs. But it is improving: he
sees that a model now seems to understand what he means when he says he will compact its context.

## Apply

- Do not trust a model's estimate of how long a task takes. Measure it.
- Tell the model about its own situation: that you will compact, that it has a token budget, that
  it runs in a loop. Recent models use this information.
- Do not read a model's answer to "what are you?" as evidence of how it was built.

## Context

- A reply on 2026-07-21 to a post about models claiming that a task needs months of human work.
- Our reading: this fits his view that models are shaped by their training data, not by lived
  experience. See [LLMs are ghosts, not animals](2025-10-01-llms-are-ghosts-not-animals.md).
- First raised on [2025-01-02](https://x.com/karpathy/status/1874656428733899128): a model has no sense of self, so what it says about itself depends on whether its makers added self-knowledge data in finetuning. Without that data its answer is a nearest-neighbour guess.
- His nanochat recipe for adding that data: [Give a model an identity with synthetic conversations](2025-10-21-give-a-small-model-an-identity-with-synthetic-data.md).
