---
title: Plan in text first, then ask an image model to illustrate, and re-roll
date: 2025-11-23
source: x
url: https://x.com/karpathy/status/1992711182537707990
also: [https://x.com/karpathy/status/1992711818155061666, https://x.com/karpathy/status/1992715615988220285, https://x.com/karpathy/status/1992647360300851696, https://x.com/karpathy/status/1992655330002817095]
themes: [output-and-reading]
summary: Get the content right in a text chat, then ask an image model for printable posters or fixed pages; expect errors and re-roll or restart the chat.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Plan in text first, then ask an image model to illustrate, and re-roll

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-11-23-plan-in-text-then-illustrate-with-an-image-model.md>

Karpathy tried Nano Banana Pro, an image model that also reasons. For a workout plan he first asked for a weekly plan in a separate text chat, giving his goals and preferences. Then he asked the model to illustrate the whole week, and each day, as posters to print. He also had it solve exam questions inside the exam page image, with doodles and diagrams, and fix a math problem "in my handwriting". It makes mistakes: one poster showed an odd push-up. You re-roll until it is right, and if it loops you start a new conversation. He asked a second model to check the exam answers, and it reported two small mistakes (see Context for how that check held up). He sees this as a sign of a future where the model's interface is an intelligent canvas.

## Apply

- Settle the content in a text conversation. Only then ask for images.
- Ask for the whole set (a week), then for each item. Compare each picture with the agreed text: in his set, the Tuesday poster showed the exercises planned for Thursday.
- Check facts, numbers and spelling in the picture yourself, against the text you agreed. If another model checks it, check its findings too. Re-roll on mistakes.
- When the model gets stuck in a loop, start a new conversation with the finished text.

## Context

- Posts of 2025-11-23. The same day he wrote that this is the GUI for text chat: see [Text chat is the terminal era](2025-03-31-text-chat-is-the-terminal-era.md).
- Related: [Use AI to learn, but test without it](2025-11-24-learn-with-ai-but-test-without-it.md), which he posted the next day on exam answers.
- Our reading of the posted exam image: the second model's check is a hint, not proof. It reported a
  spelling mistake that is not there, and it did not report a drawing of PCl5 with six chlorine
  atoms. It did find a wrong name, but the cause is another one: the image model had changed the
  printed question, from Se3P2 on the empty page to Se2P2 on the filled one. So check also the parts
  you did not ask it to change.
