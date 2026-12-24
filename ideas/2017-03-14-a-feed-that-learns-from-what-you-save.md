---
title: Have a feed that learns from what you save
date: 2017-03-14
source: blog
url: https://karpathy.medium.com/iclr-2017-vs-arxiv-sanity-d1488ac5c131
also: [https://github.com/karpathy/arxiv-sanity-lite, https://x.com/karpathy/status/2116979365242429721, https://www.youtube.com/watch?v=cdiD-9MMpb0]
themes: [knowledge-management, agent-native-software]
summary: His paper site ranked each new paper by its likeness to the ones you had saved; a small model on word counts was enough.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Have a feed that learns from what you save

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2017-03-14-a-feed-that-learns-from-what-you-save.md>

Too many research papers appear for one person to follow, so Karpathy made a site that sorts them. You save the
papers that matter to you. The site compares the words of every new paper with the words of your saved
ones, and the closest come up first in a "recommended" list. No language model is needed: it counts
words and trains a very small classifier for each person. He used it for his own fields. He points out a useful
side effect. A like costs nothing, but each saved paper changes what you see next, so people
save only what they mean. The lighter version of 2021 works with tags: each tag gets its own
recommendations, and a daily e-mail can bring them.

## Apply

- Choose one stream that is too large for you: new papers, job adverts, flats, tenders, blog posts. Our
  reading: the method does not care which.
- Ask the agent for three parts: a script that fetches the new items once a day into a local file, a
  page that lists them with a save button and your own tags, and a ranking from the text of what you saved.
- Start with his method, word counts and a small classifier for each tag. It needs no AI service: his
  ran for 30,000 papers on the smallest server of his hosting company.
- Our reading: save about ten items first, so that the ranking has something to learn from. Keep search and the plain
  list by date beside it.
- Our reading: show under each item which of your saved ones it is like, so you see why it is there, and
  put a few random items in the list, or you will only ever see more of the same.

## Context

- The site was arxiv-sanity. The post of 2017 describes the library and the ranking; the README of
  arxiv-sanity-lite (2021) has the tags, the daily job and the e-mail. In November 2026 he said that he took
  the old site down because it was too much work to maintain, and that this would be much easier today. For papers he now
  likes and uses alphaxiv.org.
- A feed ranked by rules that you write in words:
  [Go back to RSS, with a feed you control](2025-04-26-rss-reader-with-llm-feed.md).
- The same wish for videos: [HackerTube](2026-11-01-hackertube-weekend-app.md).
