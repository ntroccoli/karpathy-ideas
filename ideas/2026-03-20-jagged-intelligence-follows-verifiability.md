---
title: Jagged intelligence follows verifiability and training focus
date: 2026-03-20
source: talk
url: https://podcasts.apple.com/us/podcast/no-priors-artificial-intelligence-technology-startups/id1668002688?i=1000756334966
also: [https://karpathy.bearblog.dev/sequoia-ascent-2026/, https://x.com/karpathy/status/1882518317585650064, https://x.com/karpathy/status/1883951502093635822, https://x.com/karpathy/status/1816531576228053133, https://x.com/karpathy/status/2049903821095354523]
themes: [llm-psychology, verification]
summary: Models are sharp where rewards are checkable and where labs put training effort, and dull elsewhere; check which side your task is on.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Jagged intelligence follows verifiability and training focus

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-20-jagged-intelligence-follows-verifiability.md>

Karpathy feels he talks to a brilliant systems programmer and a ten-year-old at once. His
explanation is a guess: labs train with reinforcement learning, which works best where a result
can be checked, such as code that passes tests. Softer skills improve less: grasping what you
meant, knowing when to ask a clarifying question, humour. Models still tell the same old joke about
atoms that "make everything up", yet work for hours on a coding task. At Sequoia Ascent 2026 he
added a second axis. Skill also depends on what labs care about: what they put into the training data and the RL environments. GPT-4's gain at chess may have come from more chess data in the mix.
Models come with no manual, so you must find out whether your task is "on the rails" of that training. If not, the model struggles.

## Apply

- Give agents tasks with a checkable result: tests, a metric, a diff against known output.
- For soft work (taste, intent, writing), expect weaker output. State the intent in detail and
  review by hand.
- Our reading: tell the agent to ask a question when the request is unclear. It will not always do it alone.
- Do not infer skill in one area from skill in another. Test on your own task.
- When your task is off the rails, look at finetuning or do some of the work yourself. The LLM-written
  summary of the talk adds better context, tools and your own evals.

## Context

- From the No Priors episode of 2026-03-20; the second axis is from the Sequoia Ascent 2026 talk
  (transcript on his blog, 2026-04-30). The cause is his
  hypothesis, not a measured result, and he is not fully satisfied with it. In his own notes on the talk he
  adds money: expected revenue decides what labs put into RL training.
- Builds on [Software 2.0 automates what you can verify](2025-11-17-software-2-automates-what-you-can-verify.md)
  and [LLMs are ghosts, not animals](2025-10-01-llms-are-ghosts-not-animals.md). Founder angle:
  [Find valuable domains that are verifiable and undertrained](2026-04-30-find-valuable-verifiable-environments.md).
  How it splits public opinion: [People judge AI differently](2026-04-09-ai-capability-gap-two-groups.md).
- In January 2025 he said this view makes it natural to treat today's LLMs as tools, a kind of text calculator.
- He coined the name on [2024-07-25](https://x.com/karpathy/status/1816531576228053133), with failures such as 9.11 judged bigger than 9.9.
  His advice, above all for production: give LLMs the tasks they are good at, watch for the jagged edges, and keep a person in the loop.
