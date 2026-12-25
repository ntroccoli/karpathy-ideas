# The check-up

How to hold the way AI is used in a project against Karpathy's ideas, once. This is way 1 of the three
ways to use the collection: [a one-time check-up, browse or ask, or a task at hand](README.md). The
procedure is ours, not his. The ideas are his, in our words; each idea file has his quote and the source.

The person decides. Every proposal is an option, nothing changes without their yes, and nothing of ours
stays in their project.

**It improves how AI is used in the project, and nothing else.** You read the project to understand it.
You propose and change only the use of AI: what agents are told, what they remember, what they may do,
how their work is split and checked, and the person's own habits with AI (step 4 has the list). You never
propose or make a change to the product: its code, its features, its bugs, its dependencies, its tests,
its data.

When you are the session that works on this project, you know the work, and you are judging your own:
take every fault from a log, a file or a count, never from memory, and say in the first line of the
report that the session which did the work wrote it. When you are a fresh session, say that instead.

## 1. Get the ideas

Have the collection's files on disk, in a temporary folder outside the project, the way the request
says. With `curl`: this file, `index.md`, and later each idea file you open. Or one shallow clone,
which holds everything: `git clone --depth 1 https://github.com/ntroccoli/karpathy-ideas`. With the
plugin they are already there. Read `index.md` whole: one line for each idea. Lines marked *(view)* are his opinions; the others are
ways of working. Now you know what he says. Do not judge the project from what you remember of him.

## 2. Ask nothing

Do not ask the person anything, and do not wait: the report is the first thing they get from you.

- Take what the request says. A line the person added about what annoys them comes first.
- What the project is for, and what has gone wrong, annoyed the person or come back lately, you find
  yourself: in the project's own files, its history and its sessions (step 3).
- Open the report with what you assumed and where you took the person's complaints from, in a line or
  two.
- When the project says of itself that it is throwaway code, say so and stop
  ([vibe coding](ideas/2025-02-02-vibe-coding-for-throwaway-projects.md)).

## 3. Read how AI is used here

- The instruction files, skills and settings, in the project and at user level. The written decisions,
  handoffs and lessons.
- Two or three recent sessions whole, or the last changes where there are no session logs
  ([a few cases, not dashboards](ideas/2025-07-14-study-a-few-cases-not-dashboards.md)). Start where the
  person was annoyed or had to say something twice
  ([an eval signal](ideas/2026-02-06-count-your-frustration-as-an-eval-signal.md)).
- Three things to look at in every project: which written rules a tool enforces and which are
  only prose; who besides its author reads a change; what agents may run and read. "Nothing found here"
  is a good answer.
- A record of an earlier check-up (`docs/karpathy-ideas.md`, or the file it named): read it as the
  project's own decisions. What the person declined stays closed, unless a new idea or a changed count
  speaks for it: say which. Then, and also when there is no record but the person says that an earlier
  check-up or review ran here, read `corrections.md` and check each correction that the record does
  not list as checked. Say in one line which ones you checked and whether they apply. One that applies
  comes first in the report: propose what it says, as it says. It needs no idea of his, because it
  undoes what an earlier version of this collection told the project to do.

Note what went wrong, was done twice, waited for a person or cost much, each with its evidence: a count,
a file, a date. To count from session logs, read "Measuring from session logs" in `checklist.md`. Write
"not shown" where no number can be had. Give times in the person's own clock.

Two things before you match anything:

- **List what the person complained about** in the request and in the recent sessions, in their own
  words. Each complaint gets an answer in the report. A session log may keep what the person typed
  while the agent was working apart from their other messages: read those lines too ("Measuring from
  session logs" in `checklist.md` says where they are).
- **Take the problem that cost most and follow it to its cause in the way AI is used:** what the agents
  were told, what was checked and by whom, what the person had to repeat. Count how often it happens.
  A problem that is half understood gets an idea hung on its first fact, and the real fault stays.

The product is not gone through. You read its code, its tests and its history as far as the sessions
and the complaints lead you there, to understand what happened. Do not look for faults in it.

## 4. Hold the use of AI against his ideas

The places where AI is used in a project, and the only ones this check-up proposes on:

- what agents are told: instruction files in the project and at user level, skills, subagent files;
- prompts, briefs and templates that people or agents give to agents;
- what agents remember: handoffs, notes, lessons, docs written for agents;
- what agents may do and what holds them: settings, permissions, hooks, the checks they run;
- how the work is run: which model and effort for which work, when to start fresh, how work is split,
  checked and accepted;
- the person's own habits with AI.

The prompts and model calls inside the product are product: leave them out, unless the person names
them.

Skip a place that the project does not have. When the person named places, go deep in those and say so.

For each place:

1. Go through `index.md` again with only this place and what you saw of it in mind. Open an idea's
   file when its line may speak to something you saw here; in doubt, open it: rather one too many than
   one too few. **Read each of those idea files in full.** A line with nothing here to hold it against
   stays closed. Follow `superseded_by` to his newer view.
2. Then read the place itself with those ideas in hand: the files, not a summary of them. Run only what
   the person will not see, hear or lose by: no window, no sound, nothing that takes the keyboard or the
   focus, and no write outside a scratch folder of your own. Do not copy or change the person's own data
   (saves, records, databases). A check that needs more than this is not run: name it in the report,
   with what it would show.
3. For each idea you opened, look for the place where it shows here: a file and a line, a session and
   its date, a count. An idea is proposed when, read in full, it really speaks to that detail.
4. Keep a list for the report: the ideas opened, proposed, and read and not fitting; and the ones this
   project already follows. You may say "already followed" from an idea's line without opening its
   file, but only when you can name where the project does it; mark it so. A line that speaks to a
   complaint of the person is never "already followed": open its file.

And the other way round: for each problem you noted in step 3, which idea of his speaks to it? Search
`index.md` and `ideas/` by command, for the cause of the problem in several wordings.

**A fault in the product is evidence, not a proposal.** When the sessions or the complaints led you to
one, ask: what in the way AI was used let this through? An instruction that was missing or not loaded
when it was needed, a check that nobody ran, a review that asked nothing in particular. That answer may
be a proposal. The fault itself gets at most one line in the report, for the person to mend as they see
fit.

Do not stretch an idea to a detail it does not speak to. A problem that none of his ideas speaks to gets
one line in the report and no proposal: this check-up proposes only what his ideas bring. Before you
write "none", search once more by the cause of the problem, not by its symptom.

## 5. Weigh

- "Do" needs a cost that the problem has already caused here (harm, rework, tokens, the person's time)
  and a reason you would defend if they pushed back. The cause must be shown too: when it is your
  inference that this fault led to that cost, say so, and it is "your call". Everything else is "your
  call" as well. Be strict: the person may apply every "do" with one sentence, without reading each one
  again.
- A change that goes against a decision or a rule the person wrote is never "do". It is "your call",
  and it names the rule.
- **Propose the smallest form that would do.** Hold your own change against two ideas of his:
  [count the full cost of a part before you add it](ideas/2022-10-29-count-the-full-cost-of-every-part.md)
  and [delete on purpose](ideas/2026-07-03-delete-features-code-is-nearly-free.md). In this order: a
  line changed or deleted where it stands; a line added to a file that is loaded when it is needed; a
  setting; one more case in a check or a hook that exists. A new hook comes last, and only for a rule
  that was written and was broken with the rule in view. A line in a file that every session loads
  costs every session: say so.
- **Say what the change adds:** which file, about how many lines, who reads or runs it, and how often.
  A change that needs a new program, or code in the product, is not proposed.
- **The change is what the idea brings.** Read the idea once more against your change. When he says to
  keep a note and review it, a change that replaces the note is yours, not his: it is not proposed.
- **A change that can only show later names who looks again.** A rule cannot be seen to hold right
  after it was written: its "Done when" waits for the next compaction, the next brief, the next
  release. When the project keeps a handoff or status file that its sessions read, the change includes
  one line there: which rule, since when, and the moment that will show it, to be deleted once it was
  seen. "Adds" counts that line. Without such a file, your last message says what to watch for, and
  when.
- Set no size or count limits. Say so when a proposal goes against a habit of the person.
- Run a new check once and time it, without changing the project, before you state its cost.

## 6. Report, his ideas first

Keep it short enough to read at once. Every proposal comes from an idea of his and is about the use of
AI: the purpose is not to fix the project, but to bring his ideas into the way AI is used in it. The
one exception is the repair of a correction (step 3). Open with what you assumed and where the person's
complaints come from, in a line or two. Then the idea of his that would change most here, named by its
title, and why. Then these parts, in this order:

1. **Fixes.** An idea of his speaks to a fault in the way AI is used that you can show here. A cost
   already paid makes it a "do"; without one it is "your call". Name the place in each title.
2. **Worth trying.** What he brings: a way of working that this person would not have thought of, tied
   to something they do every week, and what it would look like here; never marked "do". Leave out a
   general precaution with nothing seen here. An empty part is a good answer.
3. **What you said.** The complaints from step 3 that are still open or not proven, each in the person's
   words with its answer: the number of a proposal, "none of his ideas speaks to this", "nothing I
   would defend", or "this is about the product, not about the use of AI". The ones that the project
   already mended go together in one line: "fixed, seen by <what>".
4. **Seen, but not from his ideas.** One line each, with the evidence, and no proposal. A fault in the
   use of AI that none of his ideas speaks to: name the idea that came nearest and, in a few words, why
   it does not speak to this fault. When it does speak to the fault, it is a proposal. And a fault in
   the product that you met on the way: start the line with "Product:", and end it with "yours to
   mend".
5. One line on what is fine as it is.
6. **Your choice.** What the person can say: "apply the ones marked do", numbers, or "apply none". The
   person may stop reading here.
7. **Reach,** for whoever reads on. One row for each place of step 4, by its name: the ideas proposed;
   the ones you opened and found not fitting, each with its reason in a few words; and the ones already
   followed here, under "Already followed (by their line, not opened)" for those you did not open. A
   proposal stands in the row of the place where its fault showed, not where its change lives. A place
   you did not look at keeps its row, with the reason. Then one line: how many idea files you opened,
   and the tool and the model that ran this check-up, as far as you know them.

Each entry has every line:

```text
N. <short title>
   - He said (<date>): <what the summary part of the idea file says he said, in one or two sentences of your own>. [<idea title>](<the address in the idea file, copied>). <"It fits directly." or "Our reading: he said it about <what>; <what we add to it>.">
   - Here: <what this project does today, with the place: a file and a line, a session and its date, a count; and "known since <when>, from <whom>" when the project or this session had already been told of it>
   - Change: <the change, and the file it lives in>. Done when: <the check that proves it>
   - Adds: <which file; about how many lines added, changed or removed; who reads or runs it, and how often>
   - Costs you: <prompts, clicks, waiting, tokens>
   - Do, or your call: <the cost already seen here, or "no cost seen yet">
```

- **An idea is proposed when, read in full, it really speaks to the detail you show.** Do not hang an
  idea on a fix to get it into the report: a fault that none of his ideas speaks to gets its line in
  part 4.
- "He said" holds only what the summary part of the file, the text under its title, says he said. The
  Apply steps of a file are ours: what comes from them goes after "Our reading:".
- **Copy the address of an idea from its file**, the line under its title; never type it. Every entry
  carries the link of its idea in its "He said" line, also when the report linked that idea further
  up. Outside the reach part's "Already followed (by their line, not opened)", name no idea that you
  did not open. Quote no more than the quote in its file, and say "Anthropic period" where the
  idea is marked so.

Two last acts before you send the report:

- Ask each address in it once, for example `curl -s -o /dev/null -w "%{http_code}" <address>`. One that
  does not answer 200 is wrong: copy it again from the file. Without web access, or when the request
  rules the web out, ask none: compare each address with the line in its file.
- Delete what you downloaded and any notes you saved. You have read what the next steps need, and the
  person may never answer.

## 7. Apply what they chose

Change nothing before the person answers. "Apply the ones marked do" means every "do" and nothing else;
numbers mean those; "apply none" means none. Then work on a new branch or after a backup, one proposal
at a time: say in one line what the change will add, make it, run its check, report the result.

- Change only the places of step 4: instruction files, skills, prompts and templates for agents, notes
  and handoffs, settings, hooks and the checks that exist. Never the product's code, its tests or its
  data, and no new program.
- When a change grows past what its entry said it adds, or turns out to need code, stop. Say what it
  would take: it is the person's call now.
- Do the work in this session. Open no other session and hand it to no other agent.
- Stop at the first check that fails and leave the later proposals unapplied. When the check itself is
  wrong, say why and let the person decide: do not bend the project to satisfy it, and do not change the
  check yourself.
- Before you change a file outside the project (user-level instructions, skills, settings), show the
  exact text and wait for a yes.
- Before you cut or move text that every session loads, list each sentence that leaves, where it goes,
  and the behaviour that shows it still holds.
- Do not name Karpathy or this collection in a file, a branch name or a commit message, unless the
  person wants that.

## 8. Finish, and leave nothing of ours behind

- Report each check's result, and where the branch or the backup is. For a change that can only show
  later, say what to watch for and when, or where you wrote the line that says it (step 5).
- Delete anything you downloaded again for these steps.
- A project that has a record: [update it](checklist.md#the-record) after any answer, "apply none"
  included. The new entry goes where the record's own order puts it: in a record of our layout the
  newest review stands above the older ones. A project without one gets none, unless the person asks. End your last message, after
  "apply none" too, with: "If you will run this again, I can keep a record in `docs/karpathy-ideas.md`."
