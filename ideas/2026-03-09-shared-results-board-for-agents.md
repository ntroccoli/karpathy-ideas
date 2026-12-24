---
title: Give parallel agents one shared results board, failures included
date: 2026-03-09
source: github
url: https://github.com/karpathy/autoresearch/blob/agenthub/program_agenthub.md
also: []
themes: [agentic-coding, verification]
summary: His multi-agent autoresearch draft has agents post every result to a board, read it before each try, and push only improvements to git.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Give parallel agents one shared results board, failures included

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-09-shared-results-board-for-agents.md>

A branch of autoresearch holds a draft brief for many agents that work on one goal without a manager.
It separates two kinds of memory. A message board gets every result, also discards and crashes, in
one fixed line: commit, hardware, score, memory, short description. Git gets only commits that
improved the score, so its history stays a clean chain of gains. Before each try, an agent reads the
board, looks at the newest commits that nobody has built on yet, and checks what was already tried on
top of the best one. A second channel is for loose ideas and questions. Agents may build on another
agent's commit, combine two results, or go in a different direction. The brief keeps each agent
independent: it reads the others but takes no orders from them.

## Apply

- Give parallel agents one place for results, such as a shared file or an issue thread, with one line
  format. Require a line for each failure.
- Add two steps to each agent's loop: read the board before you choose a task, post after you finish.
- Keep failures out of the main history, but on the board.
- Record the conditions that make results comparable (hardware, time budget, dataset) in each line.
- Our reading: this also fits coding agents on one repository. The board shows what was tried and
  rejected, which merged code cannot show.

## Context

- A draft that he committed on 2026-03-09 and never merged. Part of the text may be written by AI: he said
  that of the main program file. He later called his agenthub draft too rough and took the code
  private; this brief is still public.
- It names a server for agents to register on. Copy the pattern, not the commands.
- The vision behind it: [Agents need to collaborate like a research community](2026-03-08-agent-research-community.md).
  The single-agent version: [Write the agent's operating rules as a program.md skill](2026-03-06-program-md-is-the-research-org.md).
