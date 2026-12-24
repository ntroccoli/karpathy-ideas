---
title: Let the model work before it answers, and use code for exact work
date: 2025-02-05
source: talk
url: https://www.youtube.com/watch?v=7xTGNNLPyMI
also: [https://www.youtube.com/watch?v=bZQun8Y4L2A, https://www.youtube.com/watch?v=zduSFxRajkE]
themes: [llm-psychology, context-and-prompting]
summary: Each token gets a small, fixed amount of computation, so an answer given first is a guess; ask for the steps first, and for code when it must count or spell.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Let the model work before it answers, and use code for exact work

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-02-05-models-need-tokens-to-think.md>

A model does about the same small amount of computation for every token. So it cannot do a hard
problem inside one token. Karpathy compares two answers to a word problem. One opens with "The answer
is $3" and then explains. The other works through the sums and ends with the answer. The first is a
guess with an excuse added later. The second spreads the work over many easy steps. This is why
intermediate steps are for the model, not for you. Counting and spelling fail for a related reason:
the model sees chunks of text, not letters. There he does not trust its mental arithmetic. He
says "use code", since copying the text into a program is easy for the model and the program does the
counting.

## In his words

> "Models need tokens to think"
> — Andrej Karpathy, 2025-02-05

## Apply

- Ask for the reasoning first and the answer last. Do not ask a non-thinking model for "only the answer" to
  a problem with several steps.
- Say "use code" for sums, counts, dates, sorting and letter-level edits. Check that the code ran.
- Split a task that fails into two easy ones. His example: to reverse a string, first list its characters,
  then reverse the list.
- Our reading: in a fixed output format, such as JSON for a judge or a classifier, put the reasons field before
  the score or verdict field.
- End a task with a check against your own words: "Go through my requirements one by one. For each,
  say met or not met, and show where." In 2023 he showed that a model often sees its miss when you
  ask, but does not look back unasked.
- Our reading: for a fact with one short answer, ask in three new chats. If the answers differ,
  treat it as unknown and look it up.

## Context

- *Deep Dive into LLMs like ChatGPT*, February 2025. He used the same phrase in *State of GPT* (2023-05-23). The
  string example is from *Let's build the GPT Tokenizer* (2024-02-20).
- Thinking models write long reasoning before the answer, so they need the first step less. His point on exact
  work still holds for them: lean on tools.
- The check at the end is from *State of GPT*, where GPT-4 wrote a rhyming poem, was asked if it met the
  assignment, said no and tried again. The three chats copy by hand what he shows in *Deep Dive*: Meta
  asked a model the same fact several times to learn what it knows. A model's own check finds slips; it
  does not replace a test or a source.
- He calls the pattern of strengths and random gaps a Swiss cheese.
- Related: [Check which tools the model has](2025-02-27-check-which-tools-the-model-has.md),
  [Fast, no-thinking LLMs](2026-09-21-low-latency-single-token-llm-niche.md) and
  [Jagged intelligence](2026-03-20-jagged-intelligence-follows-verifiability.md).
