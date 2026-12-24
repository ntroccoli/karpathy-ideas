---
title: Approve the course first, then let the AI teach it
date: 2025-06-17
source: talk
url: https://www.youtube.com/watch?v=LCEmiRjPEtQ
also: [https://www.youtube.com/watch?v=hM_h0UA7upI]
themes: [learning-and-education]
summary: Asking a chat to teach you a subject gets lost; make the course as a file that a person can check, then let the AI take you through it in your language.
status: current
superseded_by:
anthropic: false
kind: practice
---

# Approve the course first, then let the AI teach it

*Unofficial summary in our words; the Apply steps are ours, not his.* This page: <https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-06-17-approve-the-course-before-the-ai-teaches-it.md>

Karpathy does not believe in telling a chat to teach you physics: the model loses its way. He splits the job in
two. One app helps a teacher to make the course. Another takes the student through it. Between
them stands the course itself, with a syllabus and a row of projects. A person can read it, check it and
correct it, and it keeps the AI on its path. In 2024 he gave the division of work: models are not good
enough to make a good course, but they are good enough to be its front. They explain the material, answer
questions and do it in any language. He called that possible with the models of the day.

## Apply

- Start from good material that people made: a textbook, a course, a manual. Our reading: let the
  agent draft a `course.md` from it: the goal, what you know already, the lessons in order, and for each lesson the pages,
  one exercise and what you can do after it. He leaves the making of the course to a teacher, so the draft needs your
  correction.
- Read this file and correct it before the first lesson. If you do not know the field, ask somebody who does, or
  compare it with the contents page of a good book.
- Then start each lesson with: "Teach me the next lesson in `course.md`. Stay with its pages." Say your
  language, and what you know from another field, so it can compare.
- Our reading: let it ask you to try the exercise before it shows a solution, and write in a `progress.md`
  what you got wrong. The next lesson starts from there.

## Context

- Talk at Y Combinator of 2025-06-17; the No Priors podcast of 2024-09-05. He was building such a course
  (LLM101n) and showed no finished product.
- His limit: a good human tutor finds your level in minutes, and in October 2025 he said that no model does
  this. See [a real tutor is a high bar](2025-10-17-calibrate-to-what-ai-can-do-tutor.md).
- Related: [Teach by building ramps to knowledge](2025-10-17-ramps-to-knowledge.md) and
  [LLMs need the practice problems of a textbook](2025-01-30-textbooks-exposition-worked-problems-practice.md).
