---
title: Write the agent's operating rules as a program.md skill
date: 2026-03-06
source: github
url: https://github.com/karpathy/autoresearch/blob/master/program.md
also: [https://github.com/karpathy/autoresearch, https://x.com/karpathy/status/2029701092347630069]
themes: [context-and-prompting, verification]
summary: program.md briefs an agent that runs for hours: one editable file, a read-only judge, one deciding number, a ledger and a simplicity rule.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Write the agent's operating rules as a program.md skill

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-06-program-md-is-the-research-org.md>

In autoresearch, the human does not edit the Python code. The human edits `program.md`, which
Karpathy calls a very light "skill". The file shows how to brief an agent that runs for hours.
Setup steps come first: agree a run tag, create a branch, read the in-scope files, check the
data, and create an empty results ledger. Then the rules. The agent may edit one file only. The
evaluation code is read-only and no new packages are allowed. One number decides success. A
"simplicity criterion" says that a tiny gain from ugly code is not worth it, and that deleting
code at equal results is a win. The loop is: commit, run, read the number, keep or reset.

## In his words

> "A 0.001 val_bpb improvement from deleting code? Definitely keep."
> — Andrej Karpathy, 2026-03-06

## Apply

- Split files into "you edit" and "never touch", and name the judge file as read-only.
- Send run output to a log file and read only a grep of it, so logs do not fill the context.
- Keep a tab-separated ledger (commit, metric, memory, keep/discard/crash, note) that is not
  committed. Use tabs, because commas break in free-text notes. In the note
  put the old value beside the new one, for example `depth 10 (was 8)`, and why a run was rejected. Log crashes too.
- Set a crash policy: fix typos, skip broken ideas, give up after a few tries, kill runs that
  take twice the budget.
- If the agent should not ask permission mid-run, say so, and say what to do when ideas run out
  (re-read the code, combine near misses).

## Context

- Repository created 2026-03-06. The README says to run the agent with permissions disabled, so
  isolate the machine or folder first.
- Overview of the loop and results: [Autoresearch](2026-03-07-autoresearch-loop.md). Same
  principle as [success criteria, not steps](2026-01-26-success-criteria-not-steps.md).
- A screenshot of 2026-03-05 shows an earlier log of his: about 110 runs in 12 hours, most of them rejected. One
  rejected change had a better loss, but its run took longer.
