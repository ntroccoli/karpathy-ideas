---
title: Autoresearch: the agent edits the code, the human edits the prompt
date: 2026-03-07
source: x
url: https://x.com/karpathy/status/2030371219518931079
also: [https://x.com/karpathy/status/2029701092347630069, https://x.com/karpathy/status/2029702379034267985, https://x.com/karpathy/status/2029957088022254014, https://x.com/karpathy/status/2030408126688850025, https://github.com/karpathy/autoresearch, https://podcasts.apple.com/us/podcast/no-priors-artificial-intelligence-technology-startups/id1668002688?i=1000756334966, https://x.com/karpathy/status/2030219327459225650, https://x.com/karpathy/status/2031144226696868077, https://github.com/karpathy/autoresearch/discussions/43]
themes: [verification, research-and-training]
summary: An agent edits the code, runs a fixed five-minute test and keeps only what improves one number, while the human tunes the prompt file.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Autoresearch: the agent edits the code, the human edits the prompt

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-07-autoresearch-loop.md>

Autoresearch is a small repo: a single-GPU, one-file LLM training script of about 630 lines. The
human edits a markdown prompt. The agent edits the training code. Each experiment is a full
training run of exactly five minutes. The agent works on a git feature branch, keeps a change
when validation loss improves and discards it when it does not. The aim is to tune the agent
setup so that it makes research progress with no human input. Karpathy says the repo is a recipe,
not a tool: give it to your agent and adapt it. He notes that his prompt is already about 90%
written by AI, and that he tunes this "meta-setup" as much as the training code.

## In his words

> "The goal is to engineer your agents to make the fastest research progress indefinitely"
> — Andrej Karpathy, 2026-03-07

## Apply

- The loop is not only for model training: he says that any measure that is cheap enough to compute will do
  ([2026-03-09](https://x.com/karpathy/status/2031135152349524125)). Our reading, examples for an ordinary computer: the load time of a page, the run time of a
  script, the size of a file, the score of a prompt on twenty test cases. Start with three files: the one that the
  agent may change, the one that measures and that it may not touch, and a page of rules.
- Pick a task with one objective number that is cheap to compute (loss, latency, test pass
  rate). Write the rule for accepting a change, as his `program.md` does: keep it when the number
  improves; treat memory use as a soft limit; weigh each gain against the code it adds (equal
  results with simpler code is a win).
- Fix the budget per experiment (here, five minutes) so runs compare fairly and one number is enough. If run time
  can vary, guard the number with it: his earlier version kept a change only if loss and training time were both no worse.
- Keep the agent on a branch. Commit each kept change, so the history is the lab notebook.
- Draw one chart of the run: a grey dot for each discarded try, a labelled dot for each kept change, a line for the
  best so far. It shows what was kept and when the gains dry up.
- Ask for a report in the morning, as his agent wrote: from which number to which, the largest gains with their
  size, what did not work, what an earlier run had found and this one could not repeat, and the table of all tries,
  made by a script from the log.
- Our reading: run it in a copy of the project or in a container, with a limit on tries, so that nothing else can break.
- Use it only where a result can be measured. If you cannot evaluate it, you cannot loop on it (his caveat on the No Priors podcast).

## Context

- Follow-up to the 2026-03-05 post where agents tuned nanochat. He said that the real benchmark is now the instructions: which agent setup improves nanochat the fastest.
- His own limit from February 2026: agents implement ideas well but invent creative ones
  poorly. He still rejects calling autoresearch mere hyperparameter tuning: see
  [Autoresearch is not hyperparameter tuning](2026-03-08-autoresearch-is-not-hyperparameter-tuning.md).
- Results: [agent-found gains transferred](2026-03-09-autoresearch-gains-transfer.md). Next step:
  [a community of agents](2026-03-08-agent-research-community.md). Same principle as
  [success criteria, not steps](2026-01-26-success-criteria-not-steps.md).
- On the No Priors podcast (2026-03-20) he said an overnight run on his hand-tuned project found settings he had missed, such as weight decay on value embeddings and Adam betas. To compare two prompt files, see [a research organisation as markdown files](2026-02-27-programming-an-agent-research-org.md).
- In his published chart (83 runs, 15 kept) most of the gain came in the first 40 runs. The last kept change is only a new random seed, which he called the blooper. The next run could not reproduce it: see [Repeat a noisy measurement](2026-03-04-repeat-noisy-measurements.md).
