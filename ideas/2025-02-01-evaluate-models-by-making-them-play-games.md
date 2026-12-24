---
title: Evaluate models by making them play each other
date: 2025-02-01
source: x
url: https://x.com/karpathy/status/1885740680804504010
also: [https://x.com/karpathy/status/1885812007523516879, https://x.com/karpathy/status/1885812672916271428, https://x.com/karpathy/status/1887945937290674498]
themes: [verification, research-and-training]
summary: A game against another model adjusts its own difficulty, so one environment tests far more than a fixed question set does.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Evaluate models by making them play each other

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-02-01-evaluate-models-by-making-them-play-games.md>

Fixed evals saturate. Karpathy likes the idea of using games to compare LLMs head to head.
When a model plays another intelligent player, the difficulty balances itself: a strong player
meets a strong opponent, so the same environment keeps giving a signal. He pointed to early
attempts, such as a text-game collection with a gym-style interface, and suggested Codenames
and Diplomacy as good fits. In both, much of the difficulty comes from reasoning about other
players and about the world, not from the rules.

He built a small Battleship app himself, in which any two models fight in real time. After he read
some traces of models that played Diplomacy, he said they sound a little meek and pacifist.

## In his words

> "Playing against another intelligent entity self-balances and adapts difficulty"
> — Andrej Karpathy, 2025-02-01

## Apply

- Pick a game with simple rules and hidden information or negotiation (Codenames, Battleship,
  Diplomacy) and let two models play. Log the moves and the reasoning.
- Swap which model plays which side, and play several rounds, because single games are noisy.
- Our reading: log the stated reasoning beside the real move and compare them. In a screenshot of his
  Battleship app, one model writes that it will shoot at the centre and then shoots at the corner.

## Context

- Posted a day after the DeepSeek-R1 wave, when the field was looking for new RL environments;
  see [RL environments are the new training data](2025-08-27-rl-environments-are-the-new-data.md).
- Our reading: he suggests the idea and early results; he does not claim a finished benchmark.
