---
title: Make small helpers for a language you are learning
date: 2025-02-27
source: talk
url: https://www.youtube.com/watch?v=EWvNQjAaOHw
also: []
themes: [learning-and-education, context-and-prompting]
summary: He keeps three saved prompts for Korean: a word list ready for flashcards, a translation piece by piece, and help with a subtitle from a screenshot.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Make small helpers for a language you are learning

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-02-27-small-helpers-for-a-foreign-language.md>

Karpathy learns Korean and made three helpers. Each is only a saved prompt. The first takes a sentence
and returns its words in dictionary form with the English beside them, one pair on each line, in a form that
his flashcard program can import. The second translates a sentence and then shows which piece of it means what,
with the small particles that other translators leave out. He likes it better than any
translator he knows, also because he can ask further questions in the same place. The third is for
television. Some shows have subtitles that are part of the picture. He takes a screenshot of the line,
pastes it, and gets the text, the translation and an explanation of each word. Then he watches on.

## Apply

- Ask the agent for three commands, or for one local page with three tabs. State your level and your language
  in each prompt. He writes that he is a beginner.
- Word list: a sentence in, one word per line out, dictionary form, then a semicolon, then the
  translation. Check that your flashcard program imports a sample.
- Piece by piece: first the whole translation, then a line for each piece of the sentence with its meaning
  and its job in the sentence. Put two complete examples in the prompt.
- Subtitle: say that the picture is a line from a show. Ask for three steps in this order: read the
  text, translate the whole, explain each word.
- Our reading: have a person who speaks the language check ten answers before you learn from them.

## Context

- From *How I use LLMs* (2025-02-27). He made them as custom GPTs; a skill, a command or a small page does
  the same.
- How he writes such prompts: [Give examples in prompts](2025-02-27-few-shot-prompts-and-saved-instructions.md).
  Why the text comes first: [Have the model transcribe an image](2025-02-27-transcribe-the-image-first.md).
