---
title: Software 3.0 means programming computers in English
date: 2025-06-17
source: talk
url: https://www.youtube.com/watch?v=LCEmiRjPEtQ
also: [https://karpathy.bearblog.dev/sequoia-ascent-2026/, https://x.com/karpathy/status/1935518272667217925, https://x.com/karpathy/status/1935519334123848101, https://x.com/karpathy/status/2049903821095354523]
themes: [agent-native-software]
summary: Prompts and context are now programs written in English: pick code, trained weights or a prompt per task; even a setup script can be text for an agent.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Software 3.0 means programming computers in English

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-06-17-software-3-0-english-as-programs.md>

Karpathy names three kinds of software. Software 1.0 is code a person writes. Software 2.0 is the
weights of a neural network, which you shape with data and an optimizer instead of writing them.
Software 3.0 starts when an LLM becomes programmable: your prompt, in plain English, is the
program. He shows a sentiment classifier that can be Python, a trained network or one prompt.
At Tesla he saw neural networks take over work from C++ code, and he expects the same flow now
toward prompts. At Sequoia Ascent 2026 he widened the frame: what is in the context window is your lever, and the LLM is the interpreter. An installer can be
text that an agent reads and fits to each machine. His
advice to new engineers: be fluent in all three, because each has strengths.

## Apply

- For each new feature, ask which layer fits: explicit code for exact rules, a trained model
  when you have data, a prompt when the task is fuzzy and the cost of an error is low.
- Our reading: treat prompts and context files in your repo as source code: review them, version them, test
  them.
- Look at code that does text matching, parsing or classifying by hand. A prompt may replace it.
- Our reading: keep the old code path until a check shows the prompt version is correct on your own cases.
- Replace a brittle setup script full of conditionals with instructions an agent follows and
  checks on the target machine.
- Write a classifier prompt the way his slide did: put the input in tags, allow exactly one word
  from a fixed list, forbid extra text, and give three examples.

## Context

- Talk at YC AI Startup School, 2025-06-17. He first described Software 2.0 in 2017: [In Software 2.0 the dataset is the source code](2017-11-11-the-dataset-is-the-source-code.md).
- Later talks reuse the frame: see [Some apps should disappear into the model](2026-04-30-some-apps-should-disappear.md).
- The same talk compares LLMs to operating systems: [LLMs are like 1960s operating systems](2025-06-17-llms-are-1960s-operating-systems.md).
- The Sequoia points are in the transcript on his blog (2026-04-30) and, in his own words, in a
  [post of the same day](https://x.com/karpathy/status/2049903821095354523). Related: [Context engineering](2025-06-25-context-engineering.md) and
  [The LLM OS](2023-09-28-llm-as-operating-system-kernel.md).
