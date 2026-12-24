---
title: Review every human intervention, and plan the work that removes it
date: 2025-12-31
source: x
url: https://x.com/karpathy/status/2006436622909452501
also: [https://x.com/karpathy/status/1988705360723763242]
themes: [verification, agentic-coding]
summary: Tesla's team chose one hard route, reviewed the clip of every takeover, sorted the causes and planned projects until the count could reach zero.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Review every human intervention, and plan the work that removes it

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-12-31-review-every-intervention-until-zero.md>

When a customer's car crossed the United States with no human takeover, Karpathy described how his old Autopilot team had worked toward that goal from the start. They picked one concrete target, a coast-to-coast drive, and tried legs of it over time. Each time a person had to take over, that was an intervention. The team sat in long sessions and watched the clips of those moments. They triaged them, put them into categories, and planned projects to close the gap, with zero interventions as the goal. In November 2025 he told the other half. He used to come back from a short test drive with about 20 clips of things to improve. When a drive gives none, you must look for failures across the whole fleet.

## Apply

Our reading: all steps below go further than the idea itself.

- Pick one real end-to-end job as the target, and count each time a person must step in.
- Save what happened at each of those moments: the input, the agent's action and the correction.
- Review them in a batch. Sort them by cause, then plan one fix for each large group, not one for each case.
- For your own coding agent the record exists already: its session logs hold each message in which you corrected or
  stopped it. Ask the agent for a page of the last month: your words, what it had done, the cause, and how
  often each cause came back. Fix the largest group with a rule, a hook or a check, and look again after a month.
- When your own trials show no more failures, sample real usage to find the rare ones.

## Context

- Quote post of 2025-12-31 on the first coast-to-coast drive with zero interventions (2,732 miles), and his test-drive post of 2025-11-12.
- Related: [A demo is the first nine](2025-06-17-demo-to-product-gap-march-of-nines.md) for why this takes years, and [Read a few cases in depth](2025-07-14-study-a-few-cases-not-dashboards.md) for the same habit of looking at single cases.
