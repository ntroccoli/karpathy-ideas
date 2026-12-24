---
title: Public benchmarks are gameable, so keep your own evals
date: 2025-11-18
source: x
url: https://x.com/karpathy/status/1990854771058913347
also: [https://x.com/karpathy/status/1891720635363254772, https://karpathy.bearblog.dev/year-in-review-2025/, https://news.ycombinator.com/item?id=50322352, https://x.com/karpathy/status/1896266683301659068, https://x.com/karpathy/status/1891555738394279976, https://x.com/karpathy/status/1990855382756164013, https://x.com/karpathy/status/2002118205729562949, https://x.com/karpathy/status/1993373007155544479, https://www.youtube.com/watch?v=zjkBMFhNj_g]
themes: [verification, llm-psychology]
summary: Benchmarks are verifiable, so labs train toward them and scores mislead; talk to each model and test it on a private set of your own tasks.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Public benchmarks are gameable, so keep your own evals

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-11-18-go-talk-to-the-model-private-evals.md>

Reacting to a new frontier model in November 2025, Karpathy said public benchmarks are gameable and
advised people to talk to the model themselves. He looked forward to the combined results of private
evals, which many people and organisations now build for themselves and sometimes report on. His
2025 review gives the reason. A benchmark is by design a verifiable environment, so it is a target
for RL with verifiable rewards and for synthetic data. Teams build training environments next to a
benchmark and grow "spikes" of skill that cover it; he calls training on the test set a new art
form. The result tops charts yet behaves oddly outside them. In November 2026 he said benchmarks are
in a very bad state and he basically does not trust them. He now points to Epoch's Capabilities
Index and its published benchmark reviews.

## In his words

> "Go talk to the model."
> — Andrej Karpathy, 2025-11-18

## Apply

- Our reading: collect 10 to 20 real prompts from your work, with notes on what a good answer looks like.
- Run them on each new model release and compare with the last run.
- To choose between two models, hide the names. Ask the agent for one local page: your question on top, two answers
  side by side marked only A and B, in random order, and a button for the better one. It shows the names and the
  count at the end. He did this once in public, with five questions, and most voters chose the older
  model in four of them.
- Our reading: add a case whenever a model fails you in real work, and test the edges of your task, not only
  its centre.
- Test with material made after the model was trained, such as a photo you took today. Famous examples are
  in the training data. Our reading: keep your private set out of prompts, training data and public repos.
- When you read a public score, check how the benchmark was built and reviewed.
- Keep a standing set of trick prompts that are easy for people and hard for LLMs, plus one open task such as an unsolved problem, and rerun it on each new model (his Grok 3 test, 2025-02).

## Context

- X post of 2025-11-18 (in February 2025 he described a personal set of gotcha prompts in a post on
  Grok 3); his 2025 review of 2025-12-19; a Hacker News reply of 2026-11-01.
- The blind test: posts of [2025-02-27](https://x.com/karpathy/status/1895213020982472863), GPT-4.5 against GPT-4o;
  the [result](https://x.com/karpathy/status/1895337579589079434) a day later. He himself preferred the newer one in all five.
- He also suggested using a different LLM every day to stay current, which he calls riding the LLM
  cycle.
- Related: [Jagged intelligence follows verifiability](2026-03-20-jagged-intelligence-follows-verifiability.md),
  [RLHF is just barely RL](2024-08-07-rlhf-is-just-barely-rl.md) and
  [A text-only eval](2026-10-02-land-or-water-eval.md).
- First raised on [2025-03-02](https://x.com/karpathy/status/1896266683301659068): he spoke of an evaluation crisis. MMLU was saturated, SWE-Bench Verified too narrow, Chatbot Arena overfit by the labs, and vibe checks open to confirmation bias. An ensemble of private evals looked promising to him. See [Leaderboards get gamed](2025-04-30-leaderboards-get-gamed-watch-real-usage.md).
- An example from November 2025: an early Gemini 3 build would not accept the real date and called his evidence fake, until he turned on its search tool. Check the tool settings before you judge a model. He says such unplanned moments, far from the usual paths, show best what a model is like; he calls it "model smell".
- In [November 2023](https://www.youtube.com/watch?v=zjkBMFhNj_g) he gave the reason to measure:
  nobody knows in detail how the parameters work together, so you can only judge an LLM by its
  behaviour. Related:
  [Do the task yourself, to know what a score means](2014-09-02-measure-your-own-accuracy-on-the-task.md).
