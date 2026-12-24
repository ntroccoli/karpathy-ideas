---
name: ideas
description: Find Andrej Karpathy's ideas that fit a task and write them into its plan, brief or prompt, or look up what he said. Use when the user asks which ideas fit what they are about to do, or what Karpathy says about working with LLMs and agents.
argument-hint: I am about to <what you will do>
allowed-tools: Read(${CLAUDE_PLUGIN_ROOT}/**), Read(/${CLAUDE_PLUGIN_ROOT}/**)
---

# Karpathy's ideas for a task

Unofficial notes on Andrej Karpathy's public ideas, one file per idea. He did not write or approve
them.

The collection is in `${CLAUDE_PLUGIN_ROOT}`: `themes/`, `ideas/`, `index.md`. Read it from there with
the Read tool; do not fetch it from the web. When you may not read it, say so and stop: do not answer
from memory. If that path is not filled in or does not exist (this skill was copied alone), download
`https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt` with `curl` into a
temporary folder outside the project and follow it.

The request: $ARGUMENTS

For something the user is about to do, follow "A task at hand". For a question, follow "Browse or
ask". For a review of a whole project, tell the user to run `/karpathy-ideas:review`.

## A task at hand

1. Read the plan, brief, prompt or review the user has for the task. Without one, the plan is what
   the user wrote in the request.
2. Read the two or three pages in `themes/` that match the task: one line per idea, practices first.
   Then open only the idea files that may fit. A cheaper model or a subagent can do this step and
   return a shortlist.
3. Keep an idea only when it changes something concrete in this task: a step, a check, a limit, a
   sentence. Drop an idea that the plan already follows, and one that would fit any task.
4. When nothing is left, say "none fits" and stop. That is a good answer: do not stretch an idea.
5. Otherwise show each idea that fits: its title with a link
   (`https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/<file name>`), the exact text to add or
   change and where, and what speaks against it here. Name only ideas that have a file. Say which
   parts of each text are yours and not from the idea, down to a single sentence or number.
6. Change nothing until the user says yes. Then write the chosen texts into that plan, brief, prompt
   or review, and nowhere else; without a file, give the text to paste. Write no record, and do not
   audit the rest of the project.

## Browse or ask

1. Read the matching pages in `themes/`, or `index.md` for every idea, newest first. Then open the
   idea files you will use.
2. Answer in your own words, with the date and the source link of each idea. Quote no more than the
   quote in the file. Say so when the collection holds nothing on the question.
3. Prefer `status: current`; a superseded idea names his newer view in `superseded_by`. "Anthropic
   period" marks ideas about Claude or Anthropic from after he joined the company: say so when you
   use one.
