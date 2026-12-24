---
title: Some apps should disappear into the model
date: 2026-04-30
source: blog
url: https://karpathy.bearblog.dev/sequoia-ascent-2026/
also: [https://karpathy.bearblog.dev/vibe-coding-menugen/, https://www.youtube.com/watch?v=96jN2OCOfLs, https://x.com/karpathy/status/1992677051892195416, https://x.com/karpathy/status/2049903821095354523]
themes: [agent-native-software]
summary: A multimodal model can do in one step what MenuGen needed a full web stack for, so in his view that app should not exist.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Some apps should disappear into the model

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-04-30-some-apps-should-disappear.md>

Karpathy built MenuGen as a normal web app: OCR the menu, generate a picture for each dish,
show the page. It needed a front end, APIs, deployment, auth and payments. He later saw a
version where you photograph the menu and a multimodal model draws the dishes straight onto the
image. Most of the app is gone, and the network turns input media into output media. His lesson:
do not see AI only as a faster way to do what exists. That app should not exist, because the network
now does the work that all the code in between did.

## Apply

- For a new idea, first try one prompt with a strong multimodal model before you design an app.
- If a prototype is "one model call plus a loop", question whether it needs auth, a database
  and hosting at all.
- Our reading: keep an app only where it adds what the model cannot: shared state, payments, private data,
  guarantees.

## Context

- In the 2025 MenuGen post he already asked whether the app could be just a prompt, like a
  custom GPT or an artifact. The 2026 talk gives the answer. See
  [Vibe coding a real app is easy locally and hard to ship](2025-04-27-vibe-coding-real-app-lessons.md).
- Source: the transcript of his Sequoia 2026 talk on his blog, and his own X post of 2026-04-30. The wider
  claim, that some apps should stop being apps, is worded that way only in the LLM-written summary; in his
  post he says that they "perhaps" should not exist.
- First raised on 2025-11-23: when a user had an image model add a photo of each dish to a menu, he called it a
  fully neural MenuGen.
- The wider question: [Look past speedups](2026-04-30-ask-what-was-impossible-before.md).
