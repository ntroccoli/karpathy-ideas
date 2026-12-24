---
title: Show big codebases as spatial maps, not file lists
date: 2026-09-12
source: x
url: https://x.com/karpathy/status/2098781917076504752
also: [https://x.com/karpathy/status/2098777547265950015, https://x.com/karpathy/status/1930326685918081077]
themes: [output-and-reading, agentic-coding]
summary: Large software is an invisible structure; code explorers could cluster modules in space and show public interfaces, private parts and live diffs.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Show big codebases as spatial maps, not file lists

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-09-12-codebases-as-spatial-maps.md>

Someone built a 120 Hz explorer for a 2.5-million-line codebase. Karpathy replies that he sees large
projects such as Linux as digital megastructures, but you cannot see them. An office looks like
people staring at screens. For an explorer he suggests 3D, or at least 2D with modules grouped in
space. Insides would show private code and data, boundaries would show public interfaces and
their call sites, and collaborators would zoom around and cast diffs.

## Apply

- Ask an agent for a map of your repo as one local HTML file: files as boxes, grouped in space by module,
  the public functions on the edge of each module, and lines to the places that call them.
- Ask for the hover he wished for: point at a variable or a function, and its links to other files light up. Our
  reading: for a first version, a file is enough.
- Ask for lenses, one colouring at a time: the age of the code from git, or test coverage (his examples). Our
  reading: also recent change and size.
- Our reading: let a script read the imports, the calls and the git history, and write the data for the map.
  A map that the model draws from memory can look right and still be wrong. Check three links by hand, and one function for every place that uses it,
  so you also find links that are missing.
- Our reading, three choices to give the agent: a folder is a module; a function is public when code outside its folder
  uses it; and parts that talk without an import, such as a web page and its server, get a line of another
  kind. A lens without data (no tests, a history of one day) says so.
- Our reading: under each box, put one sentence in plain words on what this part does, for a reader who does
  not read code. A model may write these; mark them as not checked. Keep the script, so the map can be made again tomorrow.
- Use such a map when you review a large agent-made change. Our reading: compare with the commit before the agent
  started, mark what changed, and show who uses it.

## Context

- Two replies from September 2026. Related: [Work rises into oversight](2026-10-02-oversight-and-discardable-software.md).
- First raised on [2025-06-04](https://x.com/karpathy/status/1930326685918081077): lay the repo out on a 2D canvas, hover over a variable to see its links across files, and switch lenses such as test coverage or git age.
