---
title: Turn a talk or recording into pages you can read
date: 2026-04-30
source: blog
url: https://karpathy.bearblog.dev/sequoia-ascent-2026/
also: [https://x.com/karpathy/status/1760740503614836917]
themes: [output-and-reading, knowledge-management]
summary: He gave a model his recent writing first, then the raw transcript of his talk, and got a summary and a clean transcript that he read before he published them.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Turn a talk or recording into pages you can read

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-04-30-turn-a-recording-into-pages-you-can-read.md>

The machine transcript of a talk is hard to read. For his talk at Sequoia in 2026 Karpathy tried this. First
the model read everything he had written lately on his blog and on X. Then it read the transcript and wrote
two texts: a summary, and a clean transcript without filler words and with the wrong words put
right. He read both, found no large mistakes, and published them with a note that an AI wrote them. The
pages serve people who would rather read, and models that should know what he said. Two years
earlier he had described a larger form for videos: write down the speech, cut the video into pieces of
picture and text, have a model rewrite each piece, and join them as one page with links into the video.

## Apply

- Give the agent the recording, or its transcript. A free speech model on your own computer can write the
  transcript. Our reading: then the sound stays with you, but the agent still reads the text.
- First give it text that knows the subject: what the speaker wrote, the slides, the names of the people
  and products. Our reading: this is what repairs the names.
- Ask for two files: a summary with the main points first, and the full text, cleaned, with a time
  mark for each part.
- For a video with slides, ask for the larger form: one page with a picture, the text beside it, and a link to that
  minute.
- Read it before you share it, and say that an AI wrote it, as he did. Our reading: ask for a list of the places where
  the model was not sure, and listen to those.
- Our reading: ask the people in a recording before you give it to a service.

## Context

- Blog post of 2026-04-30, which he calls an experiment; X post of 2024-02-22 with the plan for videos, which he
  found possible but not easy.
- The page can go into your notes: [Let an LLM compile and maintain your knowledge base](2026-04-02-llm-knowledge-bases.md).
- Related: [Build the thing, then build the ramp](2024-02-21-build-the-thing-then-build-the-ramp.md).
