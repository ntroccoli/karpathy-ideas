---
name: review
description: One-time check-up of how AI is used in a project, against Karpathy's ideas. It asks nothing, never touches the product's code, and changes nothing without your yes.
argument-hint: what annoys you most, the places to go deep in, or nothing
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

1. Read `check-up.md` in full. It is the procedure: follow it step by step.
2. It has you read `index.md` whole, one line for each of his ideas, before you look at the project.
3. Ask the user nothing. The check-up is about how AI is used in the project: what agents are told,
   what they remember, what they may do, how their work is split and checked. For each of these places
   open every idea that may speak to it and read it whole, and look for where it shows. Propose nothing
   for the product's code. Say at the top of the report what you assumed.
4. Change no file until the user chooses. "Apply the ones marked do" means every "do" and nothing
   else, in this session, and only in what agents read and how they are set up. Its last two steps apply the choice and leave nothing of ours behind: a record only when the
   user asks or the project has one.
