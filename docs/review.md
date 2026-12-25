# The check-up, in more detail

Our procedure, not Karpathy's ideas. The [README](../README.md#1-a-one-time-check-up) has the prompt;
[check-up.md](../check-up.md) has the steps the agent follows.

## What the agent can see

The check-up is an agent with a shell that follows our text and reads your private files: the project,
your user-level agent files (instructions, settings, skills) and your agent's session logs for the
project. Session logs hold whatever was pasted into a session, secrets included. Private data, text
from somebody else and a way to send data out are the three parts of the "lethal trifecta" that
[Karpathy shared](../ideas/2025-06-16-agent-security-is-the-wild-west.md). To lower the risk:

- **Read our files first.** They are plain text: [llms.txt](../llms.txt),
  [check-up.md](../check-up.md), [corrections.md](../corrections.md) and
  [the two skills](../skills/).
- **Use a copy that does not change.** The Claude Code plugin is a set of files on your disk, with a
  version. It updates when you ask, unless you turn on automatic updates. To pin it, add the
  marketplace with a release tag: `/plugin marketplace add ntroccoli/karpathy-ideas#<tag>`. For the
  prompts, clone the repository at a commit and give the agent the folder instead of the link.
- **Take away what the check-up does not need.** With the plugin or a clone it needs no web access. It
  changes nothing before you choose, so your agent's read-only or plan mode is enough.
- **What it may run before its report:** only what you will not see, hear or lose by. No window, no
  sound, nothing that takes the keyboard, no write outside a scratch folder of its own, and none of
  your own data copied or changed. A check that needs more is named in the report as not run.
- **Keep the logs out if you prefer.** Say "do not read session logs". The agent then reads recent
  changes, and writes "not shown" where a number needs the logs.

## Apply

In the same session, paste the second text of the [README](../README.md#step-2-make-the-changes): it
applies the ones marked "do". Or say "apply 1 and 3", or nothing at all: until you say something,
nothing changes. The agent changes only what agents read and how they are set up (instructions, skills,
templates, notes, settings, hooks), never the product's code. It works in that session, on a new branch
or after a backup, one proposal at a time. It says first what each change adds, and it stops when a
change grows past that or at the first check that fails. A "do" has already cost you something in this project and never goes against
a rule you wrote, because that one sentence applies them all.

In a new session, paste the report and this prompt:

<!-- prompt: apply -->

```text
Apply the proposals marked "do" in this review. Follow steps 7 and 8 of https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/check-up.md (download it with curl into a temporary folder outside this project and read it from disk): change only what agents read and how they are set up, never the product's code; a new branch or a backup first, one proposal at a time, in this session; say first what each change adds and stop when it grows past that; stop at the first check that fails and leave the later ones unapplied. Before you change a file outside this project, show me the exact text and wait for my yes. Report each check: pass or fail, and the result. Delete the downloaded files when you are done.
```

When it is done, only your changes stay, on the branch or beside the backup the agent names.

## Keep a record, if you will run it again

Say "keep a record", and the agent writes `docs/karpathy-ideas.md`. The trade-off: without a record, a
second run starts from zero and may propose again what you declined.

With one, the agent reads it as your own decisions. A proposal you declined stays closed, unless a new
idea or a changed count speaks for it, and a [correction](../corrections.md) that applies to you comes
first in the report. Running it again is worth it when a correction applies to you, a new idea fits, or
an applied change failed; each [log](../log.md) entry says so in "What changed for you". To stop,
delete the record.

With the plugin, update it first: `claude plugin update karpathy-ideas@karpathy-ideas`.

## All 17 questions

The check-up starts from his ideas, not from a list of questions. It always looks at three things: are
rules enforced by tools or only written down, who besides its author reads a change, and what may
agents run and read? The [checklist](../checklist.md) holds 17 questions, each with his ideas and what
to measure. Say "ask all 17" to have every one measured as well; what the agent proposes still comes
from his ideas.

## Share what you learned (optional)

Your check-up can help improve the checklist. The agent drafts a short report in a fixed format, removes
paths, names and secrets, and shows you the exact text. Nothing is sent until you say yes. See
[field reports](field-reports.md) for what is shared.

<!-- prompt: share -->

```text
Read https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/docs/field-reports.md and follow it. Draft a field report from this check-up at level 0 unless I choose 1 or 2, and write it to a local file. Scrub it, then show me the exact text and what you removed. Only after my yes, run gh issue create --repo ntroccoli/karpathy-ideas --title "Field report: <kind> <date>" --body-file <file>; without gh, give me the pre-filled new-issue link.
```
