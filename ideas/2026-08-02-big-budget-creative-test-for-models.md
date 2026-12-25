---
title: Test frontier models with a large creative job
date: 2026-08-02
source: x
url: https://x.com/karpathy/status/2083749667410727319
also: [https://x.com/karpathy/status/2083948654377996480, https://x.com/karpathy/status/2084017844455690558, https://x.com/karpathy/status/2102484651072016848, https://x.com/karpathy/status/2084080419029549276, https://x.com/karpathy/status/2135415813972897808]
themes: [ai-progress, agent-native-software]
summary: Test models with a large open job on a fixed token budget, not a small picture; they can build custom worlds nobody would spend the time on.
status: current
superseded_by:
anthropic: true
kind: practice
---

# Test frontier models with a large creative job

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-08-02-big-budget-creative-test-for-models.md>

Karpathy says simple tests such as a pelican riding a bicycle are no longer enough. His
extension: give the model the opening paragraph of The Lord of the Rings, a budget of one million
tokens (about ten dollars), and ask for a three.js render. Opus 5 worked for about two hours and
wrote some 5,500 lines of code that drew the story procedurally. The result was rough but
impressive. His main point is economic: nobody would spend the time on something this custom, but
models have unlimited patience, so it moves from nobody doing it to a plain "why not". He expects
hyper-custom worlds and games made on demand. In replies he agrees with a reader: procedural code can drive
storyboarding and control, and a video-to-video model can add the final look. He also likes the
idea of turning a historical photo into a playable world.

## Apply

- Build your own private test: one open task, a fixed token budget, a result you can inspect.
- Ask for custom worlds, simulators or games from a text or image when a one-off is enough.
- Use code for layout and control, and a video model for texture and style.
- Our reading: try the whole job in code, sound included. Say so in the prompt: no downloads, no image or
  video model, no recorded audio. Each asset then stays a text file that you can review.
- Our reading: when an expert criticises the result, hand the criticism to the agent. Ask whether it is
  right, and ask for counts from the real project.

## Context

- Related weakness: [Models cannot check their own work in video and games](2026-08-02-models-cannot-audit-video-and-games.md).
- He published the playable source at karpathy.ai/lotr-movie.
- The next day the three.js account said that AI should learn to use instanced meshes. He gave the line to
  Opus and said that he learned something. Opus agreed and counted its own scene: 1,569 separate meshes, about one
  draw call each, and only four instanced ones.
- In December 2026 a user showed a short film that Opus 5.6 made from one prompt, all in Python code. Karpathy
  was surprised too by how far this goes: images, sound, physics and animation can all come from code. The voices
  in his own August scene did not; he made them by hand with a speech service.
