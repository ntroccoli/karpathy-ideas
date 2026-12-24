---
title: Agent security is the wild west
date: 2025-06-16
source: x
url: https://x.com/karpathy/status/1934651657444528277
also: [https://x.com/karpathy/status/1934657940155441477, https://x.com/karpathy/status/1934672157734486200, https://www.youtube.com/watch?v=zjkBMFhNj_g]
themes: [security-and-dependencies, agentic-coding]
summary: Prompt injection is like early computer viruses; risk peaks with local agents and with chat connectors, and agents need narrow actions, not free bash.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Agent security is the wild west

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-06-16-agent-security-is-the-wild-west.md>

Sharing Simon Willison's "lethal trifecta" (private data, untrusted content, outside communication), he compared today to early computing. Malicious prompts hidden in web data and tools play the role of viruses, and defences are weak. He pointed to the mature idea of kernel and user space: an agent should get a few specific action types, not the power to run any bash script. He wants to adopt agents early, but the risk holds him back. In a follow-up he said the risk is highest for local agents such as Cursor or Claude Code. Chat on a website is safer until you turn on connectors, which combine badly with memory.

## In his words

> "Feels a bit like the wild west of early computing"
> — Andrej Karpathy, 2025-06-16

## Apply

- Check each agent setup for the three parts of the trifecta, and remove at least one.
- Give agents specific, limited tools instead of unrestricted shell access.
- Our reading: turn on chat connectors one at a time, and review what memory could leak.
- Test your own agent with hidden instructions in the three places he showed in 2023: faint text in
  an image, invisible text on a web page, and a document that someone shares with you.
- Close the way out, not only the way in. An answer that renders an image can leak data inside the
  image address. Our reading: block images and links to unknown hosts in anything that shows model
  output.

## Context

- June 2025, when agent and connector use was still new. Related: [rethink dependencies and the supply chain](2026-03-24-rethink-dependencies-supply-chain.md).
- In a separate reply (2025-05-20) he said that when people say "alignment" he hears computer security, now with neural nets.
- In [*Intro to Large Language Models*](https://www.youtube.com/watch?v=zjkBMFhNj_g) (November 2023)
  he explained the shared-document attack on Google Bard. Google allowed images only from its own
  domain, and the attackers then used Apps Script to write the data to a Google Doc. So a trusted
  domain is not a full defence.
