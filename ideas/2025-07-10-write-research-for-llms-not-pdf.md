---
title: Write new knowledge for AI readers, not as a PDF
date: 2025-07-10
source: x
url: https://x.com/karpathy/status/1943345514239717873
also: [https://x.com/karpathy/status/1943411187296686448, https://x.com/karpathy/status/1973098972928479588]
themes: [output-and-reading, ai-progress]
summary: As AI can infer what is already online, people's main contribution is original results; publish them as repos, CSVs and markdown that LLMs can read.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Write new knowledge for AI readers, not as a PDF

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-07-10-write-research-for-llms-not-pdf.md>

A researcher complained that nobody has time to read papers. Karpathy answered with two claims.
First, as AI improves, a person's real contribution is original knowledge: something that cannot
be worked out by reasoning from what is already online, such as the result of an experiment.
Second, such work should be written for AI readers as much as for people. A PDF is hard for a
model to use. A git repository with the analysis code, results in CSV files and explanations in
markdown is easier. He expects most attention soon to be LLM attention, and he sees room for a
"research app" built around that. In September he repeated the first point to a new AI-science
lab: we will not reason our way to Dyson spheres.

## In his words

> "PDF is an AI unfriendly format."
> — Andrej Karpathy, 2025-07-10

## Apply

- Publish results with the code that made them, the raw numbers as CSV, and a short markdown
  explanation.
- Put the experiment, not only the conclusion, in the repository.
- Our reading: give a model your repo and ask it questions, to test whether it can follow your work.

## Context

- Posted 2025-07-10 as a reply and a quote post about Michael Levin's question; related reply on
  2025-09-30. The "research app" is an open idea, not a product.
- Related: [Build docs and tools for agents, which curl instead of click](2025-03-12-write-docs-for-llms.md).
