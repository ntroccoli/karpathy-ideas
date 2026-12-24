---
title: Keep the AI on a tight leash for code you care about
date: 2025-04-24
source: x
url: https://x.com/karpathy/status/1915581920022585597
also: [https://www.youtube.com/watch?v=LCEmiRjPEtQ, https://x.com/karpathy/status/1915586183834587218, https://x.com/karpathy/status/1915618153540862145, https://x.com/karpathy/status/1930305870619128052, https://x.com/karpathy/status/1979644538185752935]
themes: [agentic-coding, context-and-prompting]
summary: Review is the bottleneck, so work in small, specific steps: give context, compare approaches, review, test and commit each change.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Keep the AI on a tight leash for code you care about

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-04-24-ai-assisted-coding-rhythm.md>

For code he cares about, Karpathy uses a fixed loop. Put the relevant context into the prompt.
Describe one small change and ask for several approaches with pros and cons, not code. Pick one and
get a first draft. Review it and learn, with the API docs open. Test. Commit, ask what to do next,
and repeat. He treats the model as an over-eager junior intern who knows all about software, but who
also bluffs, has too much courage and shows little taste for good code. In his June 2025 YC talk he
gave the reason. The AI writes code in seconds, but a person must still check it, and a 1,000-line
diff is no gain if you must find the bugs yourself. A vague prompt makes the check fail, and then
you go round in circles.

## In his words

> "tight leash on this new over-eager junior intern"
> — Andrej Karpathy, 2025-04-24

## Apply

- Put the context in first. For a small project, take all of it. He uses the tool `files-to-prompt`,
  with one `-e` for each file type that matters, `--cxml` for XML output and `--ignore` for the
  dependencies folder.
- Ask for two or three approaches with trade-offs before any code. Plan mode does this. When a draft
  goes wrong, wind back and try another approach from the list.
- Limit each request to one change you can read in a few minutes. Commit after each one that passes
  tests.
- Spend an extra minute on the prompt. On his slide, one line that asks for a rate limiter becomes:
  the algorithm by name, four requirements, three questions to think about, and a preference (simple
  over fast, standard library only).
- Ask the agent to prove a change: the test it ran, and the lines of the API docs that show each
  call is used correctly.
- Our reading: for larger work, put a fixed artifact (spec, syllabus, schema) between generation and
  use, so you can audit it.

## Context

- Posted 2025-04-24 and repeated in the YC AI Startup School talk of 2025-06-17, before agents
  could run long tasks alone.
- Still current in our reading. After December 2025 he lets agents take much larger "macro
  actions" ([Programming moved to English](2026-01-26-programming-in-english-december-shift.md)),
  and the check moved toward tests and success criteria
  ([Give agents success criteria](2026-01-26-success-criteria-not-steps.md)). But in January 2026
  he still said to watch agents "like a hawk" on code you care about
  ([subtle conceptual mistakes](2026-01-26-coding-agents-make-subtle-conceptual-mistakes.md)).
- In October 2025 he said it again: he wants chunks he can hold in his head, an agent that explains its code,
  proves the result, assumes less and asks when it is not sure, and he wants to become a better programmer on the way.
- His work on education has the same leash: one app helps a teacher make the course, another serves it to
  students, and the course between them can be checked. The rate limiter prompt is from an article by the company nilenso.
- The strict counterpart to [vibe coding](2025-02-02-vibe-coding-for-throwaway-projects.md).
  Related: [partial-autonomy apps](2025-06-17-partial-autonomy-and-autonomy-slider.md) and
  [the junior intern test](2024-12-14-would-you-hire-it-as-a-junior-intern.md).
- In April 2025 he discussed names for this mode, such as "AI-assisted coding", and agreed that "coding" now assumes AI help by default, so the old way becomes "handcoding".
- His June 2025 view on why checking is the slow step: [Verification, not generation, is the bottleneck](2025-06-04-verification-not-generation-is-the-bottleneck.md).
