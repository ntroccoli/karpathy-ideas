---
title: Measure what your text costs in tokens, not in characters
date: 2024-02-20
source: talk
url: https://www.youtube.com/watch?v=zduSFxRajkE
also: []
themes: [context-and-prompting, llm-psychology]
summary: The same content costs different numbers of tokens by format and language; check it in a tokenizer, and use the lighter format for data you send often.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Measure what your text costs in tokens, not in characters

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2024-02-20-measure-the-token-cost-of-your-formats.md>

A model reads tokens, which are chunks of text cut by a separate program, the tokenizer. Karpathy
shows that the cut is uneven. The same small data set took 116 tokens as JSON and 99 as YAML. A short
greeting took 5 tokens in English and 15 in Korean, so other languages fill the context window faster.
Tokens are what you pay for, in money and in context length. So he advises to look for compact
formats and to spend time in a tokenizer page that shows the split. The same cut explains odd
failures with spelling, with digits and with a space left at the end of a prompt.

## Apply

- Paste your instruction file, a tool result and a data sample into a tokenizer viewer. Note the token
  count of each, not only the file size.
- For structured data you send often, compare two formats on your own data and keep the lighter one.
  In his example YAML was lighter than JSON.
- For a completion-style prompt, remove the space at the end.
- Treat outside text that holds special tokens, such as `<|endoftext|>`, as a possible attack. Your code
  must encode it as plain text.
- Our reading: if you work in another language, count the tokens of long files that load in every session.

## Context

- *Let's build the GPT Tokenizer*, February 2024, with OpenAI tokenizers of that time. Counts differ
  between models, so measure on yours. The page he used is [Tiktokenizer](https://tiktokenizer.vercel.app/).
- Related: [Models need tokens to think](2025-02-05-models-need-tokens-to-think.md) and
  [Invisible Unicode characters](2025-02-12-invisible-unicode-can-hide-prompts.md).
