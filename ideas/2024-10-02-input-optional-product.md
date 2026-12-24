---
title: Make input optional, predict it and let people steer
date: 2024-10-02
source: x
url: https://x.com/karpathy/status/1841512260784816329
also: [https://x.com/karpathy/status/1840112692910272898, https://x.com/karpathy/status/1881503115855441926]
themes: [agent-native-software]
summary: An empty prompt box is a barrier; let the AI predict the input, run by default, and give people small ways to steer.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Make input optional, predict it and let people steer

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2024-10-02-input-optional-product.md>

Karpathy tells product builders not to ask users for input. To come up with input is hard, so it
keeps people out. Think of users as people who want to play. The AI can predict the input. The
product then runs by itself, and the user steers it a little.

Four days earlier he gave an example. NotebookLM turns any source into a podcast with two AI
voices. He said the format removes two barriers. Chat is hard, because you do not know what to ask:
here an AI asks the questions too. Reading is hard: here you lean back and listen. He also said that the ability of LLMs is far
ahead of the products built around it.

## In his words

> "Coming up with input is hard, and a barrier to use."
> — Andrej Karpathy, 2024-10-02

## Apply

- Open your product with a result, not with an empty box. Use what you already have (the open file,
  the last job, the uploaded source) to guess the first request, and run it.
- Offer two or three next steps to pick from beside the text field. Keep the text field.
- Give small controls that change the running result: shorter, deeper, another topic.
- Our reading: run only guesses that are cheap and easy to undo. Ask before one that costs money,
  sends something or deletes something.

## Context

- Posts of 2024-09-28 and 2024-10-02. In January 2025 he called a new feature on X, which explains
  posts to you, an application of this idea.
- Our reading: it is a rule for products, not for your own prompts to an agent. There he asks for more input:
  [Give the LLM more context by rambling into voice mode](2026-07-21-ramble-session-with-voice.md).
- Limit: a guess must help the user. He later objected to closing questions that only keep people
  in the chat: [Closing follow-up questions in chatbots are engagement bait](2026-03-25-follow-up-questions-engagementmaxxing.md).
- Related: [Build partial-autonomy apps with an autonomy slider](2025-06-17-partial-autonomy-and-autonomy-slider.md)
  and [Text chat is the terminal era](2025-03-31-text-chat-is-the-terminal-era.md).
