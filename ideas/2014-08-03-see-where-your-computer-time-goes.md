---
title: See where your computer time really goes, in a log that stays with you
date: 2014-08-03
source: blog
url: https://karpathy.github.io/2014/08/03/quantifying-productivity/
also: [https://github.com/karpathy/ulogme]
themes: [agent-native-software]
summary: He made a small local tracker of windows and typing; long days in the lab held only 5 to 6 hours of coding, which he first took for a bug in his tool.
status: current
superseded_by:
anthropic: false
kind: practice
---

# See where your computer time really goes, in a log that stays with you

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2014-08-03-see-where-your-computer-time-goes.md>

As a PhD student Karpathy wanted to know from data, not from memory, how he spent his days. The existing
trackers did not please him, so he made ulogme. A script writes down the title of the active window every
two seconds and how often keys are pressed. A small local web page draws the result. The data never leaves
the computer, because he found it too personal for a cloud. After almost three months he had surprises.
Days from morning to late night sometimes held only five to six hours of coding. He looked for a bug, but it
was true. The locked screen and the browser took the most time. One paper cost him 35 hours in the editor.

## In his words

> "I prefer my answers based on data, not confirmation-bias-susceptible personal anecdotes"
> — Andrej Karpathy, 2014-08-03

## Apply

- Ask the agent for two small parts. One runs in the background and adds a line to a plain text file: the
  time and the title of the active window. The other reads these files and draws a local web page.
- The day page, as he has it: hours per program, and the day as coloured strips, one row for work and one
  for the rest, with the exact title when you point at a strip. Add a free line for what you did that day.
- The overview page: hours per program for each day. A click on a program takes it out of the picture, so
  you can see your work alone.
- You decide which titles count as work, in a small list that you can edit.
- His second measure is how often keys are pressed. Our reading: leave it out at first, or count keys and
  never store which ones.
- Our reading: also count idle time and the locked screen, and let the page say when the recorder was
  off. Then record two normal weeks before you change anything.

## Context

- Blog post of 2014-08-03; the code is on GitHub. It ran on Ubuntu and macOS, not on Windows, and did not
  join the data of two computers.
- He left open what makes him productive (sleep, coffee, breaks). Three months of data showed how he
  worked, not why.
- Related: [Build tools like a pocket calculator](2024-09-08-build-tools-like-a-calculator.md) and
  [Test on yourself which gadget to trust](2025-03-24-test-on-yourself-which-gadget-to-trust.md).
