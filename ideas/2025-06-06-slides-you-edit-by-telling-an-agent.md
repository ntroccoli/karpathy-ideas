---
title: Edit slides by saying the change, and see what changed
date: 2025-06-06
source: x
url: https://x.com/karpathy/status/1931042840966222046
also: [https://www.dwarkesh.com/p/andrej-karpathy, https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f]
themes: [agent-native-software, output-and-reading]
summary: He wished for a Cursor for slides, and said in 2025 that nothing shows what an agent changed on a slide.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Edit slides by saying the change, and see what changed

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-06-06-slides-you-edit-by-telling-an-agent.md>

In June 2025 Karpathy complained that he still made slides by hand, although a tool like the code editor
Cursor should exist for them. Our reading: he means an editor where you say what you want and accept or
refuse the result. In October he explained what is missing. When an agent changes code, every editor shows the old and
the new lines. For a slide nothing shows the difference, because a slide is a picture with things placed on
it. Somebody must build that view. In April 2026 he had the agent of his wiki write
slide shows as plain markdown text, which a program turns into slides. Our reading: this is a way around the
problem, because a change in text can be shown.

## In his words

> "There's nothing that shows diffs for slides. Someone has to build it."
> — Andrej Karpathy, 2025-10-17

## Apply

Our reading: all steps below go further than the idea itself.

- Ask the agent to keep the presentation as text: one markdown or HTML file with a clear break
  between slides, which opens in the browser and prints to PDF.
- Say each change in a sentence: "slide 4: two columns, the numbers left". One change at a time.
- Ask for a review page. After each change it shows the slides that changed, before and
  after, side by side, and the number of those that stayed the same. You answer keep or undo for each.
- Keep the file in git, so undo is always possible, and let the agent render every slide and
  look for text that runs out of its box.
- For a presentation in another format, let the agent convert it once, and check that every slide is there.

## Context

- X post of 2025-06-06, one sentence; interview with Dwarkesh Patel of 2025-10-17; the gist on the LLM wiki of
  2026-04-04 names Marp, a format for slides in markdown.
- He wished for the editor; he did not build it.
- Why code came first: [Coding came first because it is text with diff tools](2025-10-17-coding-first-text-and-diffs.md).
