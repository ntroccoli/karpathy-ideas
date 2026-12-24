---
title: Score data with an LLM rubric and ship it as one prompt
date: 2026-03-14
source: github
url: https://github.com/karpathy/jobs
also: [https://karpathy.ai/jobs/, https://x.com/karpathy/status/2033229482316992999, https://x.com/karpathy/status/2033298710101393488]
themes: [ai-progress, output-and-reading]
summary: His jobs repo scores 342 occupations for AI exposure with an LLM rubric, lets you swap in your own prompt, and packs all data into one file for chat.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Score data with an LLM rubric and ship it as one prompt

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-14-score-with-your-own-llm-prompt-and-paste-data.md>

The jobs repo takes the US Bureau of Labor Statistics handbook (342 occupations) and builds a
treemap. Rectangle area shows employment. Colour shows a chosen metric, including "AI exposure",
a 0 to 10 score from an LLM with a written rationale. The scoring prompt is the point: you can
write a different question (humanoid robots, offshoring) and re-run. The scoring rubric gives
anchor examples for each band. He warns that the score does not predict job loss, because demand
and rules also matter. A second file, `prompt.md`, holds all data in about 45K tokens, so you can
paste it into a chat and discuss it with no code.

## Apply

- His list was a public table of occupations. Our reading: any list that is too long to read will do, such as job
  adverts, flats, schools, suppliers or papers. Write one question that a number from 0 to 10 can answer, and have the agent score each item with it.
- Score items with a rubric that has calibration anchors per band, and store the rationale
  next to each score.
- Try the first ten items and read the reasons before you run the whole list. Save after each item, so a stopped run
  goes on where it was, and list the items that failed.
- Ask for the picture as one local page: a rectangle for each item, its area from one number, its colour from
  the score, the reason when you point at it. Our reading: put a sorted table beside it.
- Keep raw pages, clean markdown and results in separate folders, so you can re-run the scoring
  step cheaply.
- Generate one `prompt.md` with the data, the method and the caveats, for chat use.
- State what the score does not mean on the chart itself, next to the colours. In the README it was not enough: see
  Context.

## Context

- Repository created 2026-03-14. Scores come from Gemini Flash via OpenRouter and are described
  as rough estimates. The README calls it a development tool, not a serious economic study.
- One day later he took the site down. People had wildly misread it, although the README explained it: they took the
  exposure score for a statement about job losses. He says it only rates how digital a job is, and that it was a
  two-hour Saturday project. The site and the repository are online again (checked 2026-12-24).
