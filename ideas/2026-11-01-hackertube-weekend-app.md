---
title: Build a bespoke app in a weekend by only talking to Claude
date: 2026-11-01
source: x
url: https://x.com/karpathy/status/2116957135661945283
also: [https://karpathy.bearblog.dev/hacker-tube/, https://news.ycombinator.com/item?id=50319793, https://news.ycombinator.com/item?id=50321177, https://news.ycombinator.com/item?id=50322851, https://x.com/karpathy/status/2116970707867566106, https://x.com/karpathy/status/2117431189074330032, https://x.com/karpathy/status/2119114537442189652, https://x.com/karpathy/status/2119130029699547594]
themes: [agentic-coding, agent-native-software]
summary: Filter with scripts first, have a cheap model label in bulk, and let a strong one build, harden and deploy; keys, server and domain stay manual.
status: current
superseded_by:
anthropic: true
kind: practice
---

# Build a bespoke app in a weekend by only talking to Claude

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-11-01-hackertube-weekend-app.md>

Karpathy was unhappy with YouTube recommendations. In about two hours with Opus 5.5 he built
HackerTube: a YouTube-style site limited to 6,454 videos that people recommended in Hacker News
comments over twenty years. He did everything by talking to Claude. By hand he only made a
YouTube API key, started a server, and bought the domain. He then gave Claude the server address
and asked it to update, secure, harden, deploy and optimize. The cost split matters. Claude first
filtered the comments by their links, with regexes, and dropped spam. A Claude Code workflow then sent the remaining
comments to Sonnet for labeling. He reports over 90% of the tokens went there; the app work took
about one million Opus tokens. He also published the data so others can rebuild.

## Apply

- Start with a short request, as he did for TristanTube, his second viewer: give the agent a link to a list by somebody you trust, and ask for a viewer in
  the style of YouTube for those videos, with a dark mode and a TV mode. Our reading: a local page is enough, with
  no server and no domain.
- Ask for what the normal site does not offer. His has a frame from the middle of each video in place of the
  uploader's picture, filters by length, type and date, a shelf of videos over an hour, loved videos with
  under 100,000 views, and a button that sends a page of videos to YouTube as a playlist, for the TV. Likes, history and
  recommendations stay in your browser.
- Split work by cost: scripts and filters first, a cheap model for bulk labeling, a strong model
  for design and deployment.
- Publish the derived dataset and tell readers to point their own agent at it.
- Give the agent the server address and ask it to harden and deploy. Review the result.
- A small browser extension can be one prompt: "Create and deploy an extension that ...".

## Context

- He used Claude Code on Opus 5.5 at medium effort as his default. He said he would not trust
  weaker models with this much freedom.
- Related: [Cheaper software raises the demand for software](2026-03-20-cheaper-software-more-demand.md) and
  [fewer bits](2026-11-01-shorter-prompts-fewer-bits.md).
- He first posted it on his blog on 2026-10-31 ([HackerTube](https://karpathy.bearblog.dev/hacker-tube/)).
  The site has recommendations without accounts, keyboard shortcuts and a data export.
- The filters, the long videos and the playlist button came the same evening, from wishes of readers
  ([his list of changes](https://news.ycombinator.com/item?id=50320460), 2026-10-31).
- On 2026-11-07 he built a second viewer, TristanTube, from Tristan's published list of top
  YouTube channels (about 47,000 videos, with a TV mode). He says Claude Code one-shotted it in
  three minutes; asked for the prompt, he could only recall it roughly, as a short request.
