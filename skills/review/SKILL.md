---
name: review
description: A check-up of how you work with coding agents, with one question and then a short list of changes. Nothing changes without your yes.
argument-hint: what has gone wrong lately, or nothing
disable-model-invocation: true
allowed-tools: Read(${CLAUDE_PLUGIN_ROOT}/**), Read(/${CLAUDE_PLUGIN_ROOT}/**)
---

# A check-up of how you work with coding agents

Unofficial. The two texts are ours, built on Andrej Karpathy's ideas. He did not write or approve them.

What the user typed after the command: $ARGUMENTS

First look for a record of an earlier check-up in the project: `docs/karpathy-ideas.md`, or the file that
check-up named. If there is one, or the user asks for the long check-up (the checklist, all 17 questions, a
repair of an earlier review), go to "The long check-up". If not, follow step 1.

## Step 1

What the user typed after the command, if anything, is the answer to the one question: do not ask it again.
If they typed nothing, ask, and end your turn there.

```text
Review how I work with coding agents in this project. First ask me one thing, what has gone wrong
or annoyed me lately, and wait for my answer. Then read our last sessions, the instruction files
and the written decisions. Look above all where agents do not look by themselves: which checks and
commands took the most time, and what they found; what I had to say twice, or found myself after
the checks had passed; which written rules were broken again, and which lessons or suggestions got
lost; what wakes the longest session, and how much it reads again; and who besides its author
reads a change. Suggest only what would stop something that has already cost us, the most costly
first, and count what each change would cost me. If a suggestion goes against a written decision
or a habit of mine, say so, and set no size limits on texts. For each: what happened (how often,
where), the change, my cost, how to check it, and "do" or "your call". Leave out what you could
not defend, say in one line what you found fine, and keep it short enough to read at once. Change
nothing until I choose.
```

## Step 2

When the user has read the list and says to apply it:

```text
Apply the ones marked do. Work on a branch or with a backup, one change at a time. Run its check
and stop at the first one that fails: tell me why, and do not bend the check. Show me the exact
text and wait for my yes before you change anything outside this project. Before you cut or move
instructions, list each sentence that leaves and where it goes. At the end tell me what changed,
what each check showed, and where the backup is.
```

## The long check-up

It keeps the record of a project current. Its files are in `${CLAUDE_PLUGIN_ROOT}`. Read
them from there with the Read tool; do not fetch them from the web, and do not delete them. When you may
not read them, say so and stop. If that path is not filled in or does not exist (this skill was copied
alone), download `https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt` with `curl`
into a temporary folder outside the project and follow its "A one-time check-up".

Read `checklist.md` in full. Its last part, "How to run this checklist", is the procedure: follow it. What
the user typed about what went wrong, if anything, answers that question; otherwise ask it.
