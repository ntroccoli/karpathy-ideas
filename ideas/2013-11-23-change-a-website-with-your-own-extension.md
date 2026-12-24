---
title: Change a website you use with a small extension of your own
date: 2013-11-23
source: blog
url: https://karpathy.github.io/2013/11/23/chrome-extension-programming/
also: [https://x.com/karpathy/status/2117431189074330032]
themes: [agent-native-software]
summary: A small browser extension can hide, add or reorder things on any site; he wrote his by hand in 2013 and says in 2026 that one request to an agent does it.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Change a website you use with a small extension of your own

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2013-11-23-change-a-website-with-your-own-extension.md>

In 2013 Karpathy did not wait for Twitter to fix its site. He wrote a small Chrome extension, about 100
lines, that ran his own code on the page. It removed useless labels and advertisements and loaded new
posts by itself. It also did something the site would never offer, because it earns nothing with it. He
had counted that 30 of the 384 accounts he followed wrote half of what he saw. So the extension counted
the posts of each account and marked the people who write rarely in yellow, and his favourites in green.
In 2026 he says that you can just tell Claude Code what the extension must do, and that it works. His example shows
YouTube videos with a picture from the middle of the video, and not the one that the uploader chose, with
a switch between the two.

## In his words

> "This gives you complete freedom in modifying any webpage to your tastes"
> — Andrej Karpathy, 2013-11-23

## Apply

- Name one site and one thing: what to hide, what to add, or what to mark. Ask for a browser extension that
  does only this, with a switch that shows the original page again.
- First versions that he describes: hide the promoted posts; mark the people who write rarely; show each
  video by a frame from its middle.
- Ask for the plain form: one folder with a manifest and a script. Load that folder yourself on the
  browser's extensions page, in developer mode.
- Our reading: let it run on that one site only, and let it send nothing anywhere. Read the list of
  permissions in the manifest before you load it.
- Our reading: save the page as a file and give it to the agent, so it finds the right parts without your
  login. When the site changes and the extension stops, ask for a repair in the same way.

## Context

- Blog post of 2013 with the code for each step; reply on X of 2026-11-03 to a person who had published
  such an extension for honest video pictures.
- The larger form of the same wish is a site of your own:
  [HackerTube](2026-11-01-hackertube-weekend-app.md).
- Related: [Build tools like a pocket calculator](2024-09-08-build-tools-like-a-calculator.md).
