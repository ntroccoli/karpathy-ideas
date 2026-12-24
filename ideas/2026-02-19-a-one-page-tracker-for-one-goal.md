---
title: Have a one-page tracker made for one goal
date: 2026-02-19
source: x
url: https://x.com/karpathy/status/2024583544157458452
also: [https://x.com/karpathy/status/1903674289490153664, https://github.com/karpathy/calorie]
themes: [agent-native-software]
summary: For an 8-week fitness goal he had a dashboard made in an hour that shows each week, its target and what is still missing; no app store has that one.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Have a one-page tracker made for one goal

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-02-19-a-one-page-tracker-for-one-goal.md>

Karpathy wanted to lower his resting heart rate from 50 to 45 in eight weeks. He says that he should not have to look for an
app for this. In about an hour Claude made a page for this one experiment. On top stand a few numbers: minutes done, the target, weeks
done. Under them is a row for each week with a field per day, a bar, a target range and a short note
on what this week still needs. The data came from his
treadmill, whose cloud service Claude had to work out. He had to find errors himself, for example mixed
units and days on the wrong dates. He had made simpler ones before. A calorie page from 2024 has a number that
runs down by itself all day and two buttons, one for food and one for exercise.

## Apply

- Tell the agent the goal in one sentence with a number and an end date, and what you will do each week.
  Ask for one local page with no account.
- Ask for his layout: the totals on top, a row per week with a field per day, the target of the week, and one
  line with what is still missing. The page ends when the goal does.
- Data: use an export or an API when there is one. Our reading: without it, a button for each
  entry is enough. Do this first, and connect the device later.
- For a budget that runs all day (his was calories; our reading: also money or screen time), ask for his small form: one large number, a
  plus and a minus button, and a list of the last entries, because you forget what you entered.
- Check the units and the dates by hand for the first days. Both were wrong in his.

## Context

- X post of 2026-02-19 with a screenshot of the page; the calorie page on GitHub (2024) and its phone version
  (posts of 2025-03-23).
- He says that one hour is still too long and that it should take a minute, when the agent already knows you
  and keeps all your small apps.
- The larger idea: [Code is now free, custom and disposable](2025-12-19-code-is-free-and-ephemeral.md). The
  phone app step by step: [Build a small app in a language you do not know](2025-03-23-build-an-app-in-a-language-you-do-not-know.md).
