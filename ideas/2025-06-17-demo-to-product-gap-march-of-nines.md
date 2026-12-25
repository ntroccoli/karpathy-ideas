---
title: A demo is the first nine; each next nine costs the same work
date: 2025-06-17
source: talk
url: https://www.youtube.com/watch?v=LCEmiRjPEtQ
also: [https://www.dwarkesh.com/p/andrej-karpathy, https://x.com/karpathy/status/1910814329303425305]
themes: [ai-progress, verification]
summary: A demo must work once, a product in every situation it meets; each further nine of reliability takes about the same work, so be sceptical of demos.
status: current
superseded_by:
anthropic: false
kind: practice
---

# A demo is the first nine; each next nine costs the same work

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-06-17-demo-to-product-gap-march-of-nines.md>

In 2013 Karpathy rode in a self-driving car for about 30 minutes with no problem. He thought the
problem was nearly solved. Twelve years later it still is not, at scale. His lesson is a large gap
between a demo and a product. Picture a yes or no for every situation the system meets: a demo needs
one yes, a product needs all of them, and one failure can be costly. He calls the path a "march of
nines": 90% reliability is the first nine, and every further nine takes about the same effort. At
Tesla his team went through some of them. He says software has the same property: a single mistake
can create a security hole. So he finds demos unimpressive and thinks "year of agents" claims are
too fast.

## In his words

> "It's a march of nines."
> — Andrej Karpathy, 2025-10-17

## Apply

- List the situations the feature will meet and mark each one as works or does not work. A demo is
  one tick; do not ship it as a product until the ones that matter are all ticked.
- Test an agent feature on the rare and awkward cases, not on the demo path. Measure its failure rate.
- Our reading: set a target in nines (for example 99.9% of runs pass your check) before you ship.
- For production code, keep human review and tests; use vibe coding only where a failure is cheap.
- When you read a launch demo, ask what the failure rate is and who handles failures.

## Context

- Said at YC AI Startup School on 2025-06-17 and again, in more detail, in the Dwarkesh Patel
  interview on 2025-10-17, where he gave the "march of nines" phrase.
- Related: [Agents will take a decade](2025-10-17-decade-of-agents-not-year.md).
- In April 2025 he noted how long the road from demo to polished product can be: AI portrait apps were an idea years before one worked well.
- Related: [Review every human intervention](2025-12-31-review-every-intervention-until-zero.md),
  how his team worked through the nines.
