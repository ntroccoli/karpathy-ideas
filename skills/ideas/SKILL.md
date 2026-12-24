---
name: ideas
description: Look up what Karpathy said about something, or find his ideas that fit a task you are about to start.
argument-hint: what does he say about …? | I am about to …
disable-model-invocation: true
allowed-tools: Read(${CLAUDE_PLUGIN_ROOT}/**), Read(/${CLAUDE_PLUGIN_ROOT}/**)
---

# Look up Karpathy's ideas

Unofficial notes on Andrej Karpathy's public ideas, one file per idea. He did not write or approve
them.

The collection is in `${CLAUDE_PLUGIN_ROOT}`: `themes/`, `ideas/`, `index.md`, `try.md`. Read it from there with
the Read tool; do not fetch it from the web. When you may not read it, say so and stop: do not answer
from memory. If that path is not filled in or does not exist (this skill was copied alone), download
`https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/llms.txt` with `curl` into a
temporary folder outside the project and follow it.

The request: $ARGUMENTS

For a question, follow "Browse or ask". For "what could I build or have?", start from `try.md`: things he
made, uses or wished for, by need, each with its idea file. For something the user is about to do, follow
"A task at hand". For a check-up of a whole project, tell the user to run `/karpathy-ideas:review`.

## A task at hand

1. Read the plan, brief, prompt or review the user has for the task. Without one, the plan is what
   the user wrote in the request.
2. Read the two or three pages in `themes/` that match the task: one line per idea, practices first.
   Add `security-and-dependencies` when the task touches text from outside, private data, credentials
   or deletion. Then open only the idea files that may fit. A cheaper model or a subagent can do this
   step and return a shortlist.
3. Keep an idea only when it changes something concrete in this task: a step, a check, a limit, a
   sentence. Drop an idea that the plan already follows, and one you would give without reading the plan.
4. When nothing is left, say "none fits" and stop. That is a good answer: do not stretch an idea.
5. Otherwise show the ideas that fit, the one that changes most first. For each: its title with a link
   (`https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/<file name>`), the exact text to add or
   change and where, and what speaks against it here. Name only ideas that have a file. Say which
   parts of each text are yours and not from the idea, down to a single sentence or number. When two
   ideas pull opposite ways, show them together and say which fits here.
6. Change nothing until the user says yes. Then write the chosen texts into that plan, brief, prompt
   or review, and nowhere else; without a file, give the text to paste. Write no record, and do not
   audit the rest of the project.

## Browse or ask

1. Search the files in `ideas/` for the words of the question; without a copy you can search, download
   `llms-full.txt` and search that. Remarks in a Context part are in no index. For a broad question,
   read the matching pages in `themes/`, or `index.md`. Then open the idea files you will use.
2. Answer in your own words, with the date and the link of each remark itself: a remark in a Context
   part can be from another day and post than its file. Quote no more than the quote in the file. Say so
   when the collection holds nothing on the question.
3. Prefer `status: current`; a superseded idea names his newer view in `superseded_by`. "Anthropic
   period" marks ideas about Claude or Anthropic from after he joined the company: say so when you
   use one.
