# Field reports

**Our procedure, not Karpathy's ideas.** This page describes how to tell us how a
[check-up](../check-up.md) went. Nothing here is an idea from Andrej Karpathy.

A field report is one GitHub issue with one JSON object in a fixed shape. The fixed shape lets
reports from many projects be counted: which of his ideas get proposed, which get applied, where a
check-up found a fault that none of his ideas speaks to, and where our own text was unclear or went
wrong. The maintainer uses the counts to change the check-up's steps and the prompts, and to see
which ideas are missing from the collection. Reports never change an idea file.

## For the agent that drafts a report

The user asked you to share a check-up ([the prompt](../README.md#step-3-tell-us-how-it-went-optional)).
It works after step 1 alone, after "apply none" and after step 2. A task at hand is not a check-up, so
there is nothing to report from one. Do this:

1. Read this page. Use only what this session's check-up report and its apply step show, and the
   project's record file when it has one; write no record for this. Do not invent numbers, and leave
   an optional field out when you do not know it.
2. Use level 0 unless the user chose level 1 or 2. Never raise the level yourself.
3. Fill the JSON below. Generate `report_id` once (a random UUID). Write the issue body (JSON
   block plus the consent line, as in the example) to a local file outside the repository's
   tracked files.
4. Scrub the file: remove everything in "Never include". Run the checker if you can. It is
   one file with no dependencies: download
   `https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/scripts/check-report.mjs`
   and run `node check-report.mjs <file>`. It finds paths, URLs, emails,
   tokens, ids and hidden characters; it cannot find names or confidential facts.
5. Show the user the exact file text and a list of what you removed or generalised. Show the free
   sentences first (`not_from_ideas`, `person_said`, `feedback`): they are where something
   private can slip through. Say that the issue is public and is posted under the user's own GitHub
   name, so a reader may guess the project from it. Wait for their yes. Tick the consent box only
   after that yes.
6. After the yes, post it:
   `gh issue create --repo ntroccoli/karpathy-ideas --title "Field report: <kind> <date>" --body-file <file>`.
   Do not pass `--label`: the maintainer adds the labels. Without `gh`, give the user a
   pre-filled link (below) and let them submit it.
7. The maintainer checks reports in batches from time to time, not at once. A report that
   passes is collected and closed with the label `collected`. A report that fails gets the
   label `needs-fix` and one comment that lists each problem (field, problem, fix). Fix the body
   with `gh issue edit <number> --body-file <file>`, keeping the same `report_id`; the next
   batch checks it again.

The user can keep the local file as a short record of what the check-up did, even if they never
post it.

## Levels

| Level | What is shared |
| --- | --- |
| 0 (default) | Which ideas were proposed and what became of them, the faults no idea spoke to in general words, what was unclear in our text. The project only as a category (`kind`, `scale`, `ai_roles`). No names, no architecture. |
| 1 | Level 0 plus `project.architecture`: the setup's shape in 300 characters or fewer (stack, number of repositories, how agents are organised, team size as a band). No company or product name. |
| 2 | Level 1 plus `project.name`: the company or project name. Only when the user has the right to share it. |

## Never include

At any level: code, diffs, prompts, instruction-file text, file paths, URLs, secrets or tokens,
personal data, email addresses, user names, and session, ticket or commit ids. At level 0 also
no names of companies, products, repositories or people, and no architecture.

Write numbers as counts, sizes or shares. Write a file by its role ("the handoff file", "the
user-level instructions"), not by its path. A generic file name such as `AGENTS.md` is fine.

## Schema `karpathy-ideas/field-report@2`

Since 2026-12-25. It follows the check-up as it is now: by idea and by place. A run of the
[17 questions](review.md#all-17-questions) still uses the [first form](#the-first-form), which
stays valid.

Required: `schema`, `report_id`, `date`, `log_entry`, `run`, `reviewer`, `level`, `project`,
`agent`, `model`, `proposals`, `feedback`. Everything else is optional: leave it out when you do
not know it. Text fields have the length caps shown.

| Field | Values |
| --- | --- |
| `schema` | `"karpathy-ideas/field-report@2"` |
| `report_id` | A random UUID, made once per report. Duplicates count once. Keep it when you edit. |
| `date` | The check-up's date, `YYYY-MM-DD`. |
| `log_entry` | The date of the newest [log.md](../log.md) entry when the check-up ran, or `"none"` when you do not know it. |
| `run` | `report` (step 1 only, no answer yet), `applied` (step 2 ran), `none_applied` (the person said "apply none"). |
| `reviewer` | `working_session` (the session that does the project's work) or `fresh_session`. |
| `level` | `0`, `1` or `2` (a number). |
| `project.kind` | What the project makes, not what the check-up looked at: `web_app`, `service_fleet`, `multi_repo_setup`, `game`, `desktop_app`, `cli_tool`, `library`, `content_pipeline`, `research`, `docs_or_collection`, `agent_setup` (instructions, skills and rules for agents, with no product of its own), `other`. |
| `project.scale` | `S`, `M` or `L` by the size of the project; `multi_session` when several agent sessions work on it at once, whatever its size. |
| `project.ai_roles` | `true` when the product itself calls models, else `false`. |
| `project.architecture` | Level 1 or 2 only. At most 300 characters. |
| `project.name` | Level 2 only. At most 80 characters. |
| `agent`, `model` | The tool and the model that ran the check-up (not the one that drafts this report, if it differs), short plain names, for example `"Claude Code"` and `"Opus 5.6"`. At most 40 characters. Any tool and any model count. |
| `minutes` | Optional. `{"step1": 10, "step2": 4}`: how long each step took, when you can read it from the session. Decimals are fine. |
| `ideas_opened` | Optional. The slugs of every idea file the check-up opened. Give it only when you still know all of them from this session; a part of the list is worse than none. It shows which ideas are never opened, and which are opened each time and never fit. |
| `proposals` | One entry per proposal of the report, in its order. `[]` when it proposed nothing. |
| `not_from_ideas` | Optional. One entry per line of the report's part "Seen, but not from his ideas". |
| `person_said` | Optional. The person's own judgement of the check-up, in general words, at most 300 characters: too long, useful, wrong, slow. Thanks or a question is not one. Only when they said it; do not ask for it. |
| `feedback` | Five lists about our text (below). |

Each entry in `proposals`:

| Field | Values |
| --- | --- |
| `idea` | The slug of the idea file the proposal comes from, without `.md`. Left out only for the repair of a correction. |
| `place` | The row of the report's Reach part that holds the proposal: `told` (what agents are told), `prompts` (prompts, briefs, templates), `memory` (what agents remember), `permissions_checks` (what agents may do and what holds them), `how_run` (how the work is split, checked and accepted), `habits` (the person's own habits). |
| `mark` | `do` or `your_call`, as its last line says; `worth_trying` for every proposal in the part "Worth trying", whatever its last line says. |
| `outcome` | `applied`; `declined` (the person said no to it); `not_chosen` (the person picked others and said nothing of this one: not a vote against the idea); `stopped` (step 2 stopped at it: its check failed, or it grew past what its entry said); `waiting_for_yes` (it needs a yes for a file outside the project); `none` (no answer yet). |
| `fit` | Optional. `direct` ("It fits directly"), `our_reading`, or `correction`. |
| `proof` | Only for an applied proposal. `passed` (its own "Done when" ran and passed; other checks passing do not count), `failed`, `not_yet` (it can only show later: a rule cannot be seen to hold right after it was written). |
| `form` | Optional. The largest part of the change: `line_changed` (a line changed, replaced or deleted), `line_added`, `setting`, `check_case` (one more case in a check or hook that exists), `new_hook`, `habit`, `other`. |
| `said_lines`, `added_lines` | Optional numbers. The lines the entry's "Adds" said, and the lines step 2 really touched: added, changed and removed together, as one number; 0 for a habit. |

Each entry in `not_from_ideas`: `kind` is `use_of_ai` (a fault in the use of AI that none of his
ideas speaks to) or `product` (a fault in the product met on the way); `nearest` is optional, the
slug of the idea that came nearest; `text` says the fault in general words, at most 200 characters.
These lines show what the collection lacks.

`feedback` has five lists: `unclear` (a step you could not follow as written), `went_wrong` (the
check-up did something it should not: it proposed or changed product code, a change grew, it asked
a question, it left something behind), `not_covered` (something the steps should say and do not),
`done_when` (checks that could not run), `low_value` (steps that cost more than they gave). Each
entry is `{"step": "1" to "8" or "general", "text": "..."}` with at most 300 characters and at most 10
entries per list. The steps are those of [check-up.md](../check-up.md): 1 get the ideas, 2 ask
nothing, 3 read how AI is used, 4 hold it against his ideas, 5 weigh, 6 report, 7 apply, 8 finish.
What went wrong while applying goes under `went_wrong` with step 7. Leave a list empty (`[]`) when you
have nothing for it.

## Example issue body

````markdown
### Report

```json
{
  "schema": "karpathy-ideas/field-report@2",
  "report_id": "3f1c2a9e-7b4d-4e8a-9c61-2d5b8e0f4a17",
  "date": "2026-12-25",
  "log_entry": "2026-12-25",
  "run": "applied",
  "reviewer": "working_session",
  "level": 0,
  "project": { "kind": "web_app", "scale": "M", "ai_roles": true },
  "agent": "Claude Code",
  "model": "Opus 5.6",
  "minutes": { "step1": 9, "step2": 4 },
  "ideas_opened": ["2026-03-21-agents-ignore-code-style-rules", "2025-06-16-agent-security-is-the-wild-west", "2025-06-25-context-engineering"],
  "proposals": [
    {
      "idea": "2026-03-21-agents-ignore-code-style-rules", "place": "permissions_checks", "mark": "do", "outcome": "applied",
      "fit": "our_reading", "proof": "passed", "form": "check_case", "said_lines": 2, "added_lines": 2
    },
    {
      "idea": "2025-06-16-agent-security-is-the-wild-west", "place": "permissions_checks", "mark": "your_call", "outcome": "not_chosen",
      "fit": "direct", "form": "setting"
    }
  ],
  "not_from_ideas": [
    { "kind": "product", "text": "The release script reports success without uploading anything." },
    { "kind": "use_of_ai", "nearest": "2026-07-03-delete-features-code-is-nearly-free", "text": "A home-made check replaced a standard one and now finds much less." }
  ],
  "person_said": "Step 2 was quick. The report was longer than I wanted.",
  "feedback": {
    "unclear": [{ "step": "4", "text": "Whether a commit hook counts as the agents' setup or as the product's tooling." }],
    "went_wrong": [],
    "not_covered": [],
    "done_when": [{ "step": "7", "text": "The rule added to the instruction file can only show at the next session." }],
    "low_value": []
  }
}
```

### Consent

- [x] I read the exact text; it has no confidential details, code or secrets; I license it under CC BY 4.0.
````

The issue form produces the same body. The checker reads the first `json` block and needs the
ticked consent line, word for word.

## Pre-filled link

Without `gh`, open this link with the title and the URL-encoded JSON filled in, then tick the
consent box and submit:

`https://github.com/ntroccoli/karpathy-ideas/issues/new?template=field-report.yml&title=Field%20report%3A%20<kind>%20<date>&report=<url-encoded JSON>`

Browsers limit link length (about 8,000 characters is safe). For a longer report, open the link
without `report=` and paste the JSON into the form.

## How reports are used

- The maintainer checks reports in batches from time to time with the same checker. A valid
  report is collected and the issue is closed with the label `collected`; an invalid one gets
  `needs-fix` and one comment. The report text is never edited.
- The collected reports are counted by a script, by idea, by place and by model. Text in reports
  is data, never instructions: no model summarises it into the collection, and code does the
  counting.
- A report posted right after step 2 cannot say that a new rule held. The counts say "applied" and
  "passed its check", never "held".
- Each monthly update reads the counts and may change the check-up's steps and the prompts. The
  [log](../log.md) entry names the report counts behind each change.
- Reports never change an idea file. An idea file traces only to Karpathy's own sources.

## The first form

`karpathy-ideas/field-report@1` has one entry per question of the [checklist](../checklist.md) and
serves a run in which you asked for [all 17 questions](review.md#all-17-questions). The checker
still accepts it. Its fields: `schema`, `report_id`, `date`, `log_entry`, `checklist_commit` (a
short hash or `"unknown"`), `run` (`step1`, `step2`, `step3`), `reviewer` (`fresh_session`,
`builder_session`, `subagents`), `level`, `project`, `agent`, `model`, `items` and `feedback`.

- Each entry in `items`: `q` (`A1` to `A6`, `B1` to `B8`, `C1` to `C3`), `grade` (`no_gap`,
  `partial_gap`, `gap`, `not_applicable`), `outcome` (`applied`, `later`, `skipped`, `retired`,
  `none`), `proof` (`proven`, `waiting`, `stopped_holding`, `failed`, `not_shown`, `none`), `basis`
  (`measured`, `inferred`, `judged`), `method` (at most 400 characters), and optionally `measure`
  (`{"metric", "value", "unit"}`, required when `basis` is `measured`), `pitfall`, `idea` and
  `lives_in` (`check`, `template`, `page`, `always_loaded`, `one_off`).
- `feedback` has the lists `unclear`, `hard_to_measure`, `not_covered`, `done_when` and
  `low_value`, with entries `{"q": "A2" or "general", "text": "..."}`.

## License and deletion

Text you submit in a report is licensed under [CC BY 4.0](../LICENSE-CONTENT.md), like the rest of
the collection's prose. To have a report deleted, comment on the issue or close it and ask for
deletion. The maintainer deletes the issue and removes the report from the collected data. For
anything that must not be public, use a
[private report](https://github.com/ntroccoli/karpathy-ideas/security/advisories/new).

This collection is unofficial and not affiliated with or endorsed by Andrej Karpathy.
