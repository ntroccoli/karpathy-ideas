# The check-up

How to hold a project against Karpathy's ideas, once. This is way 1 of the three ways to use the
collection: [a one-time check-up, browse or ask, or a task at hand](README.md). The procedure is ours,
not his. The ideas are his, in our words; each idea file has his quote and the source.

The person decides. Every proposal is an option, nothing changes without their yes, and nothing of ours
stays in their project.

Run it in a fresh session. A session that built or runs the project fills gaps from memory and reviews
its own work: when you are that session, say so at the top of the report, and that a fresh one would
see more.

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

## 3. Read the project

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
  words. Each complaint gets an answer in the report.
- **Take the problem that cost most and follow it to its cause.** Run the thing, count how often it
  happens, and look for others of the same kind. A problem that is half understood gets an idea hung on
  its first fact, and the real fault stays.

## 4. Go through the project, part by part

His ideas speak to every part of a project, not only to the way of working. The parts:

- what it gives its users, and how they see and steer it;
- its code and its structure;
- failures and data: what it does when something is wrong, and what it does with its data;
- dependencies and security: what it pulls in, and what may run and read;
- tests and proof;
- docs and knowledge;
- AI inside the product: its prompts, model calls and evals;
- the way of working with agents (what you read in step 3).

Skip a part that the project does not have. When the person named parts, go deep in those and say so.
Otherwise take a first look at each part, and end the report with the parts worth going deep in, for the
person to pick.

For each part:

1. Go through `index.md` again with only this part in mind, and open every idea that may speak to it:
   rather one too many than one too few. **Read each of those idea files in full.** Follow
   `superseded_by` to his newer view.
2. Then read the part itself with those ideas in hand: the files, not a summary of them. Run only what
   the person will not see, hear or lose by: no window, no sound, nothing that takes the keyboard or the
   focus, and no write outside a scratch folder of your own. Do not copy or change the person's own data
   (saves, records, databases); to try a failure, make a small file of your own. A check that needs more
   than this is not run: name it in the report, with what it would show.
3. For each idea you opened, look for the place where it shows here: a file and a line, a command and
   its output, a count. An idea is proposed when, read in full, it really speaks to that detail.
4. Keep a list for the report: the ideas opened, proposed, already followed here, and read and not
   fitting.

And the other way round: for each problem you noted in step 3, which idea of his speaks to it? Search
`index.md` and `ideas/`.

Do not stretch an idea to a detail it does not speak to. A problem that none of his ideas speaks to gets
one line in the report and no proposal: this check-up proposes only what his ideas bring. Before you
write "none", search once more by the cause of the problem, not by its symptom.

## 5. Weigh

- "Do" needs a cost that the problem has already caused here (harm, rework, tokens, the person's time)
  and a reason you would defend if they pushed back. Everything else is "your call". Be strict: the
  person may apply every "do" with one sentence, without reading each one again.
- A change that goes against a decision or a rule the person wrote is never "do". It is "your call",
  and it names the rule.
- Put the change where it will hold. A check, a hook or a template that the project already has comes
  before a line of prose; a line in a file that every session loads comes last.
- Set no size or count limits. Say so when a proposal goes against a habit of the person.
- Run a new check once and time it, without changing the project, before you state its cost.

## 6. Report, his ideas first

Keep it short enough to read at once. Every proposal comes from an idea of his: the purpose is not to
fix the project in general, but to bring his ideas into it. The one exception is the repair of a
correction (step 3). Open with what you assumed and where the person's complaints come from, in a line
or two. Then the idea of his that would change most here, named by its title, and why. Then these
parts, in this order:

1. **Fixes.** An idea of his speaks to a fault that you can show here, in any part of the project. A
   cost already paid makes it a "do"; without one it is "your call". Name the part in each title.
2. **Worth trying.** What he brings: a way of working that this person would not have thought of, tied
   to something they do every week, and what it would look like here; never marked "do". Leave out a
   general precaution with nothing seen here. An empty part is a good answer.
3. **What you said.** The complaints from step 3 that are still open or not proven, each in the person's
   words with its answer: the number of a proposal, "none of his ideas speaks to this", or "nothing I
   would defend". The ones that the project already mended go together in one line: "fixed, seen by
   <what>".
4. **Seen, but not from his ideas.** One line each, with the evidence, and no proposal. The costliest
   problem you followed stands here too, if none of his ideas speaks to it. Each line names the idea
   that came nearest and, in a few words, why it does not speak to this fault. When it does speak to
   the fault, it is a proposal.
5. One line on what is fine as it is.
6. **Your choice.** What the person can say: "apply the ones marked do", numbers, or "apply none". The
   person may stop reading here.
7. **Reach,** for whoever reads on. One row for each of the eight parts of step 4, by its name: the
   ideas you opened for it, and of those the ones proposed, already followed here, and read and not
   fitting, each of the last with its reason in a few words. A part you did not look at keeps its row,
   with the reason. Then one line: the tool and the model that ran this check-up, as far as you know
   them. And, when you took a first look only, the parts worth going deep in.

Each entry has every line:

```text
N. <short title>
   - He said (<date>): <what the summary part of the idea file says he said, in one or two sentences of your own>. [<idea title>](<the address in the idea file, copied>). <"It fits directly." or "Our reading: he said it about <what>; <what we add to it>.">
   - Here: <what this project does today, with the place: a file and a line, a command and its output, a count; and "known since <when>, from <whom>" when the project or this session had already been told of it>
   - Change: <the change, and where it lives>. Done when: <the check that proves it>
   - Costs you: <prompts, clicks, waiting, tokens>
   - Do, or your call: <the cost already seen here, or "no cost seen yet">
```

- **An idea is proposed when, read in full, it really speaks to the detail you show.** Do not hang an
  idea on a fix to get it into the report: a fault that none of his ideas speaks to gets its line in
  part 4.
- "He said" holds only what the summary part of the file, the text under its title, says he said. The
  Apply steps of a file are ours: what comes from them goes after "Our reading:".
- **Copy the address of an idea from its file**, the line under its title; never type it. Name no idea
  that you did not open. Quote no more than the quote in its file, and say "Anthropic period" where the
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
at a time: make the change, run its check, report the result.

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

- Report each check's result, and where the branch or the backup is.
- Delete anything you downloaded again for these steps.
- A project that has a record: [update it](checklist.md#the-record) after any answer, "apply none"
  included. A project without one gets none, unless the person asks. End your last message, after
  "apply none" too, with: "If you will run this again, I can keep a record in `docs/karpathy-ideas.md`."
