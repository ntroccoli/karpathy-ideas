---
title: LLMs are ghosts, not animals
date: 2025-10-01
source: blog
url: https://karpathy.bearblog.dev/animals-vs-ghosts/
also: [https://x.com/karpathy/status/1973435013875314729, https://www.dwarkesh.com/p/andrej-karpathy, https://www.youtube.com/watch?v=96jN2OCOfLs, https://x.com/karpathy/status/1979644538185752935, https://x.com/karpathy/status/1973756330449236009, https://x.com/karpathy/status/1973454746754363579, https://x.com/karpathy/status/1992018398436524230]
themes: [llm-psychology, research-and-training]
summary: Frontier LLMs are statistical distillations of human text, a different kind of mind from animals; pretraining is a stand-in for evolution, not a copy of it.
status: current
superseded_by:
anthropic: false
kind: view
---

# LLMs are ghosts, not animals

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-10-01-llms-are-ghosts-not-animals.md>

After he heard Richard Sutton on a podcast, Karpathy gave his own view. Sutton wants agents that
learn from experience alone, like animals, and doubts that LLMs fit that ideal. Karpathy agrees
that today's systems are full of human input: human text, curated finetuning data and
human-tuned training environments. He calls the result "ghosts", imperfect replicas of humanity.
He does not think animals are a from-scratch example either. A baby zebra runs within minutes;
evolution gave its brain a strong starting point. Pretraining on internet text plays that role
for a network, as a crude substitute. He does not know if ghosts will drift toward animals or
away, like planes and birds. He still wants animal ideas for agents: curiosity, play, self-play
and culture.

## In his words

> "Pretraining is our crappy evolution."
> — Andrej Karpathy, 2025-10-01

## Apply

- Do not expect an LLM to have stable drives or a smooth skill level. Test what it does on
  your task.
- Explain model behaviour from its training (human text, task rewards, user votes), not from
  human motives. Threats and praise are not a technique.
- When you judge a research idea, ask what plays the starting prior and what plays later
  learning. Do not take animal examples as proof that a blank-slate learner works.
- Memory files such as CLAUDE.md are a text-based form of learning during use.

## Context

- Blog post on 2025-10-01, repeated in his Dwarkesh interview and his 2025 review.
- Follow-up: [LLMs are shaped by commercial evolution](2025-11-29-llms-shaped-by-commercial-evolution.md).
- Related: [Models are sharp where rewards are checkable](2026-03-20-jagged-intelligence-follows-verifiability.md).
- He holds these views with double-digit percent uncertainty.
- He chose the word "ghost" because LLMs are digital, echo the living, are not fully understood, are called up by a training ritual, and need not be evil. He dislikes "shoggoth", which pictures an animal monster.
- At Sequoia 2026 he said the frame may be a little bit of philosophy, with no list of clear
  practical results. For him it is a reason to be suspicious of the system and to learn by trying.
