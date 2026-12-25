---
title: Leaderboards get gamed; watch real usage
date: 2025-04-30
source: x
url: https://x.com/karpathy/status/1917546757929722115
also: [https://x.com/karpathy/status/1909520827155992833, https://x.com/karpathy/status/1909642960935043581, https://x.com/karpathy/status/1917612148345430377, https://x.com/karpathy/status/1896266683301659068, https://www.youtube.com/watch?v=7xTGNNLPyMI]
themes: [verification, ai-progress]
summary: Public arenas get gamed: he goes by his own use and word of mouth from many small private evals; rankings by real usage may become a good signal.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Leaderboards get gamed; watch real usage

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-04-30-leaderboards-get-gamed-watch-real-usage.md>

After a paper on the LMArena leaderboard, he said his own experience matched its doubts. A Gemini model once ranked far ahead of the rest, but it was worse in daily use. Claude 3.5 felt top tier to him yet ranked low. Several small models with little real knowledge ranked high. His reading: some labs focus on arena score, so they build better arena models, not better models. He suspected such models favour nested lists, bullets and emoji. As a new candidate for a hard-to-game eval he named the OpenRouter rankings. People there switch models for real work, with private evals and a real cost, so each choice is a vote. But he said OpenRouter did not yet have enough use, or enough kinds of use. In a reply he said he used a word-of-mouth blend of many small private evals.

## Apply

- Do not choose a model from one public leaderboard. Test it on a few tasks of your own for several days.
- Keep a small private eval set from your real work and re-run it on each new model.
- Use rankings by real usage, such as the share of traffic a model gets, only as a second signal. In April 2025 he saw them as promising, not ready.

## Context

- April 2025. Related: [go talk to the model: private evals](2025-11-18-go-talk-to-the-model-private-evals.md) and [all LLMs sound the same](2024-10-06-all-llms-sound-the-same.md).
- In a reply of 2025-04-08 he called the pull toward arena style a "taste issue", like superhero films taking over Hollywood.
- First raised in [*Deep Dive into LLMs*, 2025-02-05](https://www.youtube.com/watch?v=7xTGNNLPyMI): the arena had become a bit gamed, so use it only as a first pass. On [2025-03-02](https://x.com/karpathy/status/1896266683301659068) he said Chatbot Arena got so much attention, partly through him, that labs overfit to it by mining its prompts, sending many private test runs and training on its rankings. His answer then was an ensemble of private evals.
