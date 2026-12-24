---
title: Let an agent turn public data into a game map you can browse
date: 2026-11-26
source: x
url: https://x.com/karpathy/status/2125779541952246039
also: [https://x.com/karpathy/status/2125787014880702868, https://x.com/karpathy/status/2126351765033689519]
themes: [agentic-coding, output-and-reading]
summary: An agent can join dozens of public datasets on one grid and show them in a game's terms, which makes dry statistics fun to explore.
status: current
superseded_by:
anthropic: true
kind: practice
---

# Let an agent turn public data into a game map you can browse

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-11-26-turn-public-data-into-a-game-map.md>

Karpathy asked Claude to fill a Civilization-style map with real data about the United States.
Opus 5.5 downloaded and parsed 31 public sources, such as the Census, BLS, NOAA and USGS.
It placed elevation, land cover, GDP, jobs, plants, ports, parks and more on one hex grid of
25 km cells. Each number then got a game meaning: gold stands for GDP, the buildings of a city
show what its economy does best, and its people show what jobs its residents hold. Special sites
are picked by fixed public criteria, such as how many people visit a park. The site has 19 map
lenses, a view for 524 metro areas, and a tool that lists or plots any county figure and stays in
sync with the map. The
run took about seven hours and 45,000 lines of code. Claude chose to leave out a few states and
territories. He does not know where the project goes next, but finds it fun to browse.

## In his words

> "The data is converted into Civilization language, e.g. Gold yield is GDP."
> — Andrej Karpathy, 2026-11-26

## Apply

Our reading: all steps below go further than the idea itself.

- Start smaller than he did: your town, region or country, five sources and one map. A reader says that a version
  for France took 30 minutes, from open national data.
- Pick a familiar game or interface as the language for dry data, and ask the agent to map each
  column to one of its terms.
- Ask for one shared grid or key that every source is joined on, so the views stay linked.
- Ask the agent to choose special items by a stated, published rule, and to show that rule.
- After the run, list what the agent left out (Claude chose to skip some states) before you
  publish.
- Ask also for the part that is useful without the game: choose any column and see it as a table, as a plot
  and on the map. This works for a spreadsheet of your own too; the
  map needs rows that are places.
- Put the source link on the page, as his "?" button does.

## Context

- He built it in the Claude Code desktop app with Opus 5.5 at medium effort and ultracode
  turned on. In the post he says he has only about half of his weekly Claude quota left. In a
  reply he says it ran on his regular subscription.
- Other people soon built versions for [France](https://x.com/karpathy/status/2126028982059761936) and India. Asked whether anyone was
  building a China version, he answered at least 50 people, judging by his quote posts.
- His broader interest here is a digital twin of a whole country:
  [A whole country as a digital twin](2026-11-27-a-country-as-a-digital-twin.md).
- Related: [Test frontier models with a large creative job](2026-08-02-big-budget-creative-test-for-models.md)
  (custom worlds and games on demand) and
  [Build a bespoke app in a weekend by only talking to Claude](2026-11-01-hackertube-weekend-app.md).
- Site: karpathy.ai/usaciv.
