# The check-up, in more detail

Our procedure, not Karpathy's ideas. The [README](../README.md#1-a-one-time-check-up) has the prompt;
the [checklist](../checklist.md#how-to-run-this-checklist) has the steps the agent follows.

## What the agent can see

The check-up is an agent with a shell that follows our text and reads your private files: the project,
your user-level agent files (instructions, settings, skills) and your agent's session logs for the
project. Session logs hold whatever was pasted into a session, secrets included. Private data, text
from somebody else and a way to send data out are the three parts of the "lethal trifecta" that
[Karpathy shared](../ideas/2025-06-16-agent-security-is-the-wild-west.md). To lower the risk:

- **Read our files first.** They are plain text: [llms.txt](../llms.txt),
  [checklist.md](../checklist.md), [corrections.md](../corrections.md) and
  [the two skills](../skills/).
- **Use a copy that does not change.** The Claude Code plugin is a set of files on your disk, with a
  version. It updates when you ask, unless you turn on automatic updates. To pin it, add the
  marketplace with a release tag: `/plugin marketplace add ntroccoli/karpathy-ideas#<tag>`. For the
  prompts, clone the repository at a commit and give the agent the folder instead of the link.
- **Take away what the check-up does not need.** With the plugin or a clone it needs no web access. It
  changes nothing before you choose, so your agent's read-only or plan mode is enough.
- **Keep the logs out if you prefer.** Say "do not read session logs". The agent then reads recent
  changes, and writes "not shown" where a number needs the logs.

## Apply

In the same session, say "apply the ones marked do", "apply 1 and 3" or "apply none". The agent works
on a new branch or after a backup, one proposal at a time, and stops at the first check that fails.
In a new session, paste the report and this prompt:

<!-- prompt: apply -->

```text
Apply the proposals marked "do" in this review. Follow steps 7 and 8 of "How to run this checklist" in https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/checklist.md (download it with curl into a temporary folder outside this project and read it from disk): a new branch or a backup first, one proposal at a time, stop at the first check that fails and leave the later ones unapplied. Before you change a file outside this project, show me the exact text and wait for my yes. Report each check: pass or fail, and the result. Delete the downloaded files when you are done.
```

When it is done, only your changes stay, on the branch or beside the backup the agent names.

## Keep a record, if you will run it again

Say "keep a record", and the agent writes `docs/karpathy-ideas.md`. The trade-off: without a record, a
second run starts from zero and may propose again what you declined.

With one, the same prompt does a revisit: corrections first, then the new [log](../log.md) entries and
what has moved since. A proposal you skipped comes back only for a new idea or a changed measurement.
A revisit is worth it when a correction applies to you, a new idea fits, or an applied change failed;
each log entry says so in "What changed for you". To stop, delete the record.

With the plugin, update it first: `claude plugin update karpathy-ideas@karpathy-ideas`.

## All 17 questions

The check-up always measures three questions: are rules enforced by tools or only written down, does a
person still review and understand the code, and what may agents run and read? The others are asked
when something in the project points to them. Say "ask all 17" to have every one measured.

## Share what you learned (optional)

Your check-up can help improve the checklist. The agent drafts a short report in a fixed format, removes
paths, names and secrets, and shows you the exact text. Nothing is sent until you say yes. See
[field reports](field-reports.md) for what is shared.

<!-- prompt: share -->

```text
Read https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/docs/field-reports.md and follow it. Draft a field report from this check-up at level 0 unless I choose 1 or 2, and write it to a local file. Scrub it, then show me the exact text and what you removed. Only after my yes, run gh issue create --repo ntroccoli/karpathy-ideas --title "Field report: <kind> <date>" --body-file <file>; without gh, give me the pre-filled new-issue link.
```
