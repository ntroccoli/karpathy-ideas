---
title: Models write over-defensive error handling
date: 2025-10-08
source: x
url: https://x.com/karpathy/status/1976077806443569355
also: [https://x.com/karpathy/status/1981009115523789169, https://x.com/karpathy/status/1976082963382272334]
themes: [agentic-coding]
summary: Models write over-defensive code that hides real failures and lets a program run on with wrong data; he mocks it and prefers the short, plain version.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Models write over-defensive error handling

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-10-08-models-over-defensive-about-exceptions.md>

Karpathy jokes that models are terrified of exceptions, as if RL had taught them to fear errors
above all. Over-defensive code hides real failures: the program keeps going with wrong data. In a
reply of 2025-10-22 he made the same joke with code. Someone had posted a short JSON loader from
Codex. Karpathy called it extremely dangerous and "improved" it. His version is a parody: it adds a
long docstring, a file check, errors caught and raised again, and a type check. The short loader was
the good one. This matches his other note that agents add too much defensive code. Our reading: the
cause may be training on tasks where a crash counts as failure.

## Apply

- Add a rule to the agent instruction file: let errors propagate; no blanket try/except; no silent fallbacks.
- In review, search diffs for broad except clauses, for functions that log and return None or NaN, and for checks that reject valid input. In his mock `divide(a, b)`, a small but legal divisor returns NaN.
- Prefer a check that fails loudly, such as an assert, to a fallback.

## Context

- Posted 2025-10-08. The follow-up reply is dated 2025-10-22.
- Related: [stitching tools by task](2025-08-24-stitch-coding-tools-by-task.md). In March 2026 he reported that agents often ignore style rules in instruction files, so enforce this with a linter or hook, not only prose.
