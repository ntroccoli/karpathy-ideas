---
name: review
description: One-time check-up of how you work with coding agents, against Karpathy's ideas. Nothing changes without your yes.
argument-hint: what has gone wrong lately, or nothing
disable-model-invocation: true
allowed-tools: Read(${CLAUDE_PLUGIN_ROOT}/**), Read(/${CLAUDE_PLUGIN_ROOT}/**)
---

# A check-up with Karpathy's ideas

Unofficial. The ideas are Andrej Karpathy's, in our words; the procedure is ours. He did not write
or approve it.

The collection is in `${CLAUDE_PLUGIN_ROOT}`. Read its files from there with the Read tool; do not
fetch them from the web, and do not delete them. When you may not read them, say so and stop. If that
path is not filled in or does not exist (this skill was copied alone), download
`https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt` with `curl` into a
temporary folder outside the project and follow it.

What the user said with the command: $ARGUMENTS

## A one-time check-up

1. Read `checklist.md` in full. Its last part, "How to run this checklist", is the procedure: follow
   it.
2. It first looks for the project's record: `docs/karpathy-ideas.md`, or the file the last review
   named. No record means a first review. A record means a revisit, which reads `corrections.md` and
   the newer entries of `log.md` first; when a correction applies, it proposes the repair and gives
   other gaps one line each. Say in one line which path you took and why.
3. It asks the user three short questions, then reads, measures and proposes. Change no file until
   the user chooses, the record included.
4. Steps 7 and 8 apply the choice and leave nothing of ours behind: a record only when the user asks
   or the project has one.
