---
title: Let an agent find your local devices and build a better control app
date: 2025-12-28
source: x
url: https://x.com/karpathy/status/2005067301511630926
also: [https://x.com/karpathy/status/2005097695279824904, https://x.com/karpathy/status/2005098402938585314]
themes: [agent-native-software, agentic-coding]
summary: Claude Code found a home-automation system on the network, read its manual, paired with it and listed every device, so he could replace a slow vendor app.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Let an agent find your local devices and build a better control app

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-12-28-let-an-agent-reverse-engineer-your-home-devices.md>

Inspired by a post where an agent controlled an oven, Karpathy tried Claude Code on his Lutron home system. The agent found the controllers on the local network, scanned ports, read metadata and firmware, and found the vendor's PDF online. It wrote a script to start pairing and told him which button to hold for 3 seconds. Then it got the certificates, listed all lights, shades, heating and sensors, and switched the kitchen lights to test. He is now vibe coding his own command centre and dropping the slow vendor app. Setup needs: the agent must be on the same Wi-Fi, and pairing needed a physical button press on the panel. He notes that many other devices may have no such step.

## Apply

- Pick one device whose vendor app is poor, and ask an agent to find it on your local network and read the vendor docs.
- Do the physical approval steps yourself (button, code). Our reading: keep the secrets it fetches out of git.
- Ask for a first test that is harmless, such as toggling a light, before you build anything on top.
- Then ask for one local page with every device, its state and its switch, and for names for groups of actions. For
  his later assistant "sleepy time" means that all lights go out.
- A camera can tell you what happened: a cheap check for a change in the picture first, then a vision model on
  your own computer, then a message with the picture and one sentence. His told him that a parcel van had come.
- Our reading: treat local devices that need no pairing step as a security risk to check.
- Our reading: make the agent read the device state after each command. In the oven photo that
  inspired him, the API accepted the command and the oven stayed off; the agent noticed and tried
  another way.

## Context

- Post of 2025-12-28 and replies the same day. The routines and the camera are from the No Priors podcast of
  2026-03-20, where he also tells how the agent found his music system and played a song in the study after about three
  requests: see [Apps should be APIs](2026-03-20-apps-become-apis-agents-are-glue.md). That the vision model runs on
  a machine of his own is from his [post of 2026-02-25](https://x.com/karpathy/status/2026731645169185220).
- Related: [Arrange your work so that it needs almost no action from you](2025-12-28-aggressively-jit-your-work.md) and [Some apps should disappear](2026-04-30-some-apps-should-disappear.md).
