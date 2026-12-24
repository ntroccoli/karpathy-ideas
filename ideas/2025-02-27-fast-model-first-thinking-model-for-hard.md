---
title: Try a fast model first, switch to a thinking model for hard problems
date: 2025-02-27
source: talk
url: https://www.youtube.com/watch?v=EWvNQjAaOHw
also: [https://x.com/karpathy/status/1929597620969951434, https://x.com/karpathy/status/1929603170365485416, https://x.com/karpathy/status/1929600512384745801, https://www.youtube.com/watch?v=7xTGNNLPyMI]
themes: [context-and-prompting, llm-psychology]
summary: For your own chat questions, know which model you use; start fast, move to a reasoning model for hard code and math, and compare several vendors.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Try a fast model first, switch to a thinking model for hard problems

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-02-27-fast-model-first-thinking-model-for-hard.md>

Karpathy asks users to check which model answers them. Free tiers often use a smaller model that
writes worse and makes up more. Bigger models cost the vendor more, so they sit behind paid tiers.
Thinking models can spend minutes on a chain of thought. They help most on hard math and code. For
simple questions, such as travel ideas, they only add waiting time. His habit in the chat app: use
the fast model first. When the answer looks weak, switch to a thinking model. In his demo, the plain
flagship model missed a gradient bug and a thinking model found it after about a minute. Claude 3.5
Sonnet, Gemini and Grok 3 found it too, from the same prompt, and Sonnet had no thinking mode. He
often asks several vendors the same question and calls them his "LLM council".

## Apply

- This order is for your own questions. When you build something that runs many times, do the
  reverse:
  [Get the best result first, then make it cheaper](2023-05-23-get-the-best-result-first-then-cut-the-cost.md).
- Look at the model selector before you rely on an answer. Write the model name in your notes.
- If the work is professional and the cheaper offer is not good enough, consider paying for the top
  tier.
- Turn on "think" or "reasoning" mode only for hard debugging, math or planning.
- When one model misses a bug, or a question has no single right answer, ask two or three vendors.
  Our reading: in his demo a second vendor helped as much as a slower model.
- Our reading: write down your own router like his: which model for quick questions, hard questions,
  code and long research, and which models you will not use. Update it when the model list changes.

## Context

- From *How I use LLMs* (2025-02). The model names in the video (GPT-4o, o1 pro, Claude 3.5 Sonnet,
  Grok 3, DeepSeek R1) are dated. The habit does not depend on them.
- Related: [Check which tools the model has](2025-02-27-check-which-tools-the-model-has.md).
- In February 2025 the plain fast model covered about 80 to 90% of his use. In June 2025 he shared his own ChatGPT router: the fast daily model for simple questions (about 40% of his use), the reasoning model o3 for hard or important ones (about 40%), GPT-4.1 for code edits (about 10%), and Deep Research to learn a topic in depth (about 10%). In replies he said the real choice is whether a question is important enough to wait for.
- In his marked-up picture of that model menu, four of the eight models carry a red X: every "mini"
  and the old "pro" model. He limited this to the chat app. For paid API calls he agreed that a
  small reasoning model at a ninth of the price makes sense.
