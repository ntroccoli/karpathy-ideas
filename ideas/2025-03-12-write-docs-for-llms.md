---
title: Build docs and tools for agents, which curl instead of click
date: 2025-03-12
source: x
url: https://x.com/karpathy/status/1899876370492383450
also: [https://karpathy.bearblog.dev/vibe-coding-menugen/, https://x.com/karpathy/status/1914488029873627597, https://x.com/karpathy/status/1914494203696177444, https://www.youtube.com/watch?v=LCEmiRjPEtQ, https://x.com/karpathy/status/2026360908398862478, https://karpathy.bearblog.dev/sequoia-ascent-2026/, https://x.com/karpathy/status/1899888970206765270, https://x.com/karpathy/status/1914489538006933770, https://x.com/karpathy/status/1914495790237802843, https://x.com/karpathy/status/1924989020867858641, https://x.com/karpathy/status/1930423462516142277, https://x.com/karpathy/status/1930853275143979224, https://x.com/karpathy/status/2026367067407180063]
themes: [agent-native-software, output-and-reading]
summary: The main user of your product or docs is becoming an LLM agent, so ship markdown docs, a CLI or API, and skills, not only pages to click.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Build docs and tools for agents, which curl instead of click

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-03-12-write-docs-for-llms.md>

In March 2025 Karpathy said most content is still written for humans, while nearly all attention
will become LLM attention. In April he put it as a notice: the main audience of your product or
library is now an LLM. LLMs scrape, read and run curl; they do not look and click. He prefers one
markdown docs file with a copy button to a large docs site. In February 2026 he made it a test
for product owners. Can an agent use your product? Can your docs be exported as markdown? Is
there a CLI or MCP server, and are there skills for it? Command-line tools suit agents because
they are old technology that an agent can combine with the whole terminal. A prediction-market
CLI let Claude build a terminal dashboard in about three minutes.

## In his words

> "LLMs don't like to click, they like to curl."
> — Andrej Karpathy, 2025-04-21

## Apply

- Keep one complete markdown file per project (README or AGENTS.md) that you can paste into an
  agent. Serve every docs page as plain markdown at the same address with `.md` at the end, as the
  Vercel and Stripe docs on his slides do.
- Add an `llms.txt` at your site root (his 2025 YC talk). The example on his slide first says what a
  model would wrongly assume, such as what the library does not work with, and then gives each link
  one line.
- Offer every important action as a CLI command or API call with clear help and machine-readable
  output. The LLM-written summary of his 2026 talk, which he read and
  published, adds structured logs, setup without a screen, limited permissions and a record of each action.
- Search your docs for the word "click" and put a command beside each one. He showed Vercel doing
  this with cURL. Our reading: test by asking an agent to do the setup, and count the steps that
  need an account or a browser.
- Write a skill file for the product: when to use it, the commands, the common errors.
- Install the CLIs you use (git hosting, cloud, payments) and let your agent use them.

## Context

- Posts of 2025-03-12, 2025-04-21 and 2025-07-10 (what would a paper for an LLM look like?), the
  YC talk of 2025-06-17, and the "Build. For. Agents." post of 2026-02-24. At Sequoia 2026 he
  asked again for docs made for agents, with a text to paste into his own. The longer list of surfaces
  (APIs, MCP servers, schemas, logs) is only in the LLM-written summary of that talk.
- Related facets: [Make the whole DevOps lifecycle agent-native](2026-03-26-devops-as-code-for-agents.md),
  [Apps should be APIs](2026-03-20-apps-become-apis-agents-are-glue.md),
  [Explain things to agents](2026-03-20-explain-to-agents-not-people.md) and
  [Opaque, binary-format tools](2025-06-04-opaque-binary-uis-are-ngmi.md).
- [Software 3.0](2025-06-17-software-3-0-english-as-programs.md) names agents as a third consumer
  of software.
- In March 2025 he said that putting a codebase into one file is easy; the hard part is knowledge locked in formats made for people, such as web pages, PDFs, images and video.
- For research results, see [Write new knowledge for AI readers, not as a PDF](2025-07-10-write-research-for-llms-not-pdf.md).
- Under the 2026 post someone joked that CLIs had buried MCP. He does not see the two as direct
  competitors: where the work runs, where state is kept and how much the tool is tied to one system
  all matter. He had no clean way to think about it yet.
