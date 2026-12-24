---
title: Hard closed problems are easy; long autonomous jobs are hard
date: 2024-11-10
source: x
url: https://x.com/karpathy/status/1855659091877937385
also: [https://x.com/karpathy/status/1882498281089241545, https://x.com/karpathy/status/1891909328795492703]
themes: [ai-progress, verification]
summary: LLMs solve hard problems served neatly in a prompt but struggle with long, coherent, autonomous work, and we need evals for that.
status: current
superseded_by:
anthropic: false
kind: view
---

# Hard closed problems are easy; long autonomous jobs are hard

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2024-11-10-llms-solve-hard-prompts-but-fail-long-jobs.md>

Karpathy applies Moravec's paradox to LLM evals. Models solve hard, closed problems that arrive neatly in a prompt. They struggle with long, autonomous, coherent sequences, so you would not hire them for menial jobs. He asks for evals of such "menial job" work: long context, coherence, autonomy and common sense.

## Apply

- Give agents closed, well-specified chunks of work.
- Handle long-horizon coordination yourself, or use tight checkpoints and a state file.
- Test a new agent on a long task from your own work, not only on puzzles.

## Context

- Posted 2024-11-10. Related: [the junior intern test](2024-12-14-would-you-hire-it-as-a-junior-intern.md), which sets a week-sized task as the bar.
- In 2025 he made the same split about the Humanity's Last Exam benchmark: neatly served tasks will improve, while long, error-correcting jobs stay hard, a case of Moravec's paradox. See [Three breakthroughs so far](2025-02-18-three-breakthroughs-more-leaps-needed.md).
