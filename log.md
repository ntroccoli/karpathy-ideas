# Sweep log

Each update of the collection: when it ran, the period of sources it covered, and what changed.
Newest first.

## 2026-12-25 — the check-up opens fewer files and reads all you said (release 2026.12.9)

- **What changed for you:** the check-up opens an idea's file when its one line may speak to something
  it saw in your project, not every file that might fit, and it reads what you typed while your agent
  was working, which a session log keeps apart from your other messages.
  - **You ran the check-up before:** there is no need to run it again for this.
  - **You saved the older prompts:** they still work and get the new steps.
  - **You have the plugin:** update it; `review` follows the new steps.
- **Why:** the first field report in the new form said that 61 idea files were read whole for seven
  proposals. And two runs on one project differed because one of them had read only part of what the
  person said.
- **Changed:**
  - [check-up.md](check-up.md), step 3: the list of your complaints also takes the messages you typed
    during work. [checklist.md](checklist.md), "Measuring from session logs", says where they are.
  - Step 4: a file is opened when its line may speak to something seen here; a line with nothing to
    hold it against stays closed. In our runs that halved the files opened. "Already followed" may be
    said from a line only with the place where your project does it, and a line that speaks to a
    complaint of yours is always opened.
  - Step 5: a change that can only show later (a rule shows at the next compaction, not now) names who
    looks again: one line in the project's handoff when it keeps one, else a sentence in the last
    message.
  - Step 8: a new entry in a record goes where the record's own order puts it.
  - The reach part of the report puts each proposal in the row of the place where its fault showed.
  - 51 summary lines are mended, because the check-up chooses from them. Three of the old lines said
    more than the summary of what he said in their own file holds; those are corrected.
- **Tried and left out:** one page of his ideas sorted by the place where they apply. In two runs on
  a real project it saved no tokens and found no more than the index, and it was larger.
- **Checklist impact:** none; one sentence in "Measuring from session logs".

## 2026-12-25 — tell us how it went: the feedback step is back (release 2026.12.8)

- **What changed for you:** the [README](README.md) has a third, optional text to paste after a
  check-up. Your agent drafts a short report, removes paths, names and secrets, and shows you the exact
  text; nothing is sent until you say yes, and then it is a public issue under your own GitHub name.
  - **You ran the check-up and want to help:** paste step 3 in that session. It works after step 1
    alone, after "apply none" and after step 2.
  - **You have the plugin:** nothing to do; the text is in the README.
- **Why:** this step left the README with release 2026.12.2, so nobody who pasted the prompts was
  offered it, and its form still counted the 17 questions that the check-up no longer asks.
- **Changed:**
  - [docs/field-reports.md](docs/field-reports.md): a second form, by idea and by place. For each
    proposal: the idea, the place, "do" or "your call", what became of it, and the lines it said it
    adds beside the lines it added. Then the faults that none of his ideas speaks to, what you said
    about the run if you said something, and what was unclear or went wrong in our text. It names the
    tool and the model, whichever they are.
  - "Not chosen" is not counted as a no to an idea, and a rule that was just written reports "not
    yet": a report made right after step 2 cannot say that it held.
  - The first form stays valid for a run of all 17 questions.
- **Checklist impact:** none.

## 2026-12-24 — the check-up is about how AI is used, never the product (release 2026.12.7)

- **What changed for you:** the check-up now proposes and changes only how AI is used in your project:
  what your agents are told, what they remember, what they may do, how their work is split and checked,
  and your own habits with them. It no longer goes through your product, and its second text never
  touches the product's code.
  - **You pasted the second text of 2026.12.6:** look at what it built. In one of our own projects a
    proposal marked "do" grew into about 760 lines of code, where a saved list and a few lines of
    instruction would have done. Keep what you want of it; the new text would not have built it.
  - **You saved the older prompts:** take the two new ones from the [README](README.md). The old second
    text does not hold the agent to the agents' files.
  - **You have the plugin:** update it; `review` follows the new steps.
- **Why:** 2026.12.6 was a mistake of ours. These are his ideas on working with LLMs and agents, and
  the check-up is there to bring them into the way you use AI, not to review or mend your product. On a
  real project its second step ran for an hour and a half and wrote product code.
- **Changed:**
  - [check-up.md](check-up.md), step 4: six places where AI is used replace the eight parts of the
    project. A fault in the product that the agent meets on the way is followed to what in the use of
    AI let it through; the fault itself gets one line, "yours to mend".
  - Step 5: the smallest form that would do comes first (a line changed or deleted, a line added, a
    setting, one more case in a check or a hook that exists), held against two of his ideas: the full
    cost of a part, and deleting on purpose. Each proposal says what it adds: which file and about how
    many lines. The change must be what the idea brings.
  - Step 7 and the second text: only the agents' files, in the same session; the agent says first what
    a change adds and stops when it grows past that.
  - Where to paste it: into the session that does the work, while you are using it. The report says in
    its first line whether that session or a fresh one wrote it.
  - The prompts that your own product sends to a model are product: left out unless you name them.
- **What you lose:** faults in your product as worked-out proposals. Use a code review for those.
- **Checklist impact:** none; the questions are the same. "Ask all 17" still covers its two questions
  on the product.

## 2026-12-24 — the check-up looks at the whole project and asks nothing (release 2026.12.6)

- **What changed for you:** the check-up now goes through your project part by part, not only through the
  way you work with coding agents, and it asks you nothing. There are two texts to paste: the first
  reports, the second applies the proposals marked "do".
  - **You saved the older prompt:** it still works, and gets the new steps. It is told to ask nothing.
  - **You ran the check-up before:** run it again if you want his ideas on the project itself: its code,
    its failures and data, its dependencies, its tests, its docs, the AI inside it.
  - **You have the plugin:** update it; `review` follows the new steps.
- **Why:** his ideas speak to every part of a project. In our reports whole themes stayed silent, such
  as software for agents and learning, because the check-up read only the instruction files and the
  sessions.
- **Changed:**
  - [check-up.md](check-up.md), step 4: for each part the agent opens every idea that may speak to it,
    reads it whole, and shows the place where it shows: a file and a line, a command and its output, a
    count. The limit of twelve ideas is gone.
  - Step 2: no questions. The report opens with what the agent assumed and where it took your complaints
    from. You may add a line of your own after the prompt.
  - A "do" has already cost something in your project and never goes against a rule you wrote, because
    one sentence applies them all.
  - Before the report the agent runs only what you will not see, hear or lose by: no window, no sound,
    and none of your own data copied or changed.
  - The report ends with its reach: for each part, the ideas opened, proposed, already followed, and
    read and not fitting with the reason; then the tool and the model that ran it.
  - Without a part named you get a first look at every part; add "Go deep in: ..." to choose.
- **Checklist impact:** none; the questions are the same.

## 2026-12-24 — the check-up starts from his ideas (release 2026.12.5)

- **What changed for you:** the check-up now reads the list of all his ideas before it looks at your project,
  and every proposal comes from one of them: what he said, with the date and the link, what happens in your
  project, the change and its cost. The prompt in the [README](README.md) is the same.
  - **You ran the check-up before:** there is no need to run it again. If you do, the report is new: it
    names ideas that the checklist did not link, and it answers what you complained about, in your words.
  - **You have a record:** it is read as your own decisions. What you declined stays closed.
  - **You saved an older prompt:** it still works, and leads to the new steps. Add "Ask all 17." to have
    the 17 questions measured as well.
  - **You have the plugin:** update it; `review` follows the new steps.
- **Why:** the purpose is to bring his ideas into your project, not to fix it in general. The check-up of
  2026.12.4 could reach the 50 ideas that the checklist links, out of 240, and in our runs it named an idea
  by its title and link without opening it.
- **Changed:**
  - New file [check-up.md](check-up.md): the steps your agent follows. It asks two questions, not three.
  - The agent opens every idea file before it names the idea, and says in "He said" only what he said. What
    is ours is marked "Our reading".
  - A fault that none of his ideas speaks to gets one line and no proposal.
  - Every idea file ends the line under its title with its own address. The agent copies a link from there,
    and asks each link once before it sends the report.
  - The download is deleted before the report is sent.
  - [checklist.md](checklist.md) keeps its 17 questions, the record's layout and how to count from session
    logs. Its procedure is used when you ask for all 17.
- **Checklist impact:** none; the questions are the same.

## 2026-12-24 — the check-up with Karpathy's ideas is back (release 2026.12.4)

- **What changed for you:** the check-up of 2026.12.2 is the check-up again. The two short texts of 2026.12.3
  are gone from the README: an agent that followed them never read one of Karpathy's ideas, and to bring his
  ideas into your project is what this collection is for.
  - **You ran the two texts:** the changes you chose can stay. For his ideas on how you work, run the
    check-up in the [README](README.md).
  - **You saved an older prompt, or you have a record:** nothing changes.
  - **You have the plugin:** after the update, `review` does the check-up of 2026.12.2 again.
- **Kept from 2026.12.3:** the ten new ideas, the details added to others, and [try.md](try.md) with the
  things you could have.
- **Changed:** [AGENTS.md](AGENTS.md) opens with the purpose of the project, and every change is judged by it.
  The README says that the check-up measures against his ideas, that each proposal comes with its idea and
  the link, and how to have all 17 questions measured ("Ask all 17.").
- **Checklist impact:** none; the questions are the same.

## 2026-12-24 — a check-up in two texts, and things you could have (release 2026.12.3)

- **What changed for you:** the check-up is now two short texts that you paste into the session you
  already work in. There is nothing to download, and it asks one question. New is
  [try.md](try.md): things Karpathy made, uses or wished for that you can have too. There is no need to run
  the check-up again.
  - **You saved an older prompt:** it still works. It leads to the long check-up, whose files stay.
  - **You have a record** (`docs/karpathy-ideas.md`): use the long check-up in
    [docs/review.md](docs/review.md). `/karpathy-ideas:review` does that by itself.
  - **You have the plugin:** after the update, `review` gives the two texts, and `ideas` also answers
    "what could I build or have?".
- **Why:** people want to be finished soon. The README began with a long explanation, and it said nothing
  about the small things that Karpathy makes for himself.
- **Changed:**
  - The README has the two texts with the idea behind each point, ten things you could have, and "Browse or
    ask", which now holds the prompt for a task too.
  - The long check-up with its 17 questions moved to [docs/review.md](docs/review.md). It asks what it
    asked before.
  - The example of a report in the README is from the new texts. The drawing is gone: it showed the long
    check-up.
  - More detail in the ideas that try.md leads to, such as the wiki, the code map and the book reader.
- **Checklist impact:** none of the ten new ideas changes a question. All are things to have:
  - [2013-11-23-change-a-website-with-your-own-extension](ideas/2013-11-23-change-a-website-with-your-own-extension.md)
  - [2014-08-03-see-where-your-computer-time-goes](ideas/2014-08-03-see-where-your-computer-time-goes.md)
  - [2017-03-14-a-feed-that-learns-from-what-you-save](ideas/2017-03-14-a-feed-that-learns-from-what-you-save.md)
  - [2025-02-27-small-helpers-for-a-foreign-language](ideas/2025-02-27-small-helpers-for-a-foreign-language.md)
  - [2025-03-17-a-safety-check-of-your-digital-life](ideas/2025-03-17-a-safety-check-of-your-digital-life.md)
  - [2025-03-24-test-on-yourself-which-gadget-to-trust](ideas/2025-03-24-test-on-yourself-which-gadget-to-trust.md)
  - [2025-06-06-slides-you-edit-by-telling-an-agent](ideas/2025-06-06-slides-you-edit-by-telling-an-agent.md)
  - [2025-06-17-approve-the-course-before-the-ai-teaches-it](ideas/2025-06-17-approve-the-course-before-the-ai-teaches-it.md)
  - [2026-02-19-a-one-page-tracker-for-one-goal](ideas/2026-02-19-a-one-page-tracker-for-one-goal.md)
  - [2026-04-30-turn-a-recording-into-pages-you-can-read](ideas/2026-04-30-turn-a-recording-into-pages-you-can-read.md)

## 2026-12-24 — a one-time check-up that leaves nothing behind (release 2026.12.2)

- **What changed for you:** the check-up (called "project review" before) no longer leaves a record
  in your project, unless you ask for one. There is no need to run it again.
  - **You have a record** (`docs/karpathy-ideas.md`): nothing changes. The next run finds it, does a
    revisit and keeps it current. If you will not run it again, you can delete the file.
  - **You have the plugin:** after the update, `ideas` runs only when you call it, as `review` did. You
    can also remove it; the README says how, and the prompts do the same work.
  - The prompts you saved still work. One that asks for a record gets one.
- **Why:** a person who used this once and was done found that it stayed in their project.
- **Changed:**
  - The check-up comes first, then browse or ask, then a task at hand. Its prompt has nothing to fill in.
  - The agent does not name this project in your files, branches or commit messages, unless you want
    that, and tells you where the branch or the backup is.
  - Without a record, a second run starts from zero and may propose again what you declined.
- **Checklist impact:** A1 names no model version for the shorter prompts idea; the advice is the same.
  In the procedure, step 8 (finish) and the record.

## 2026-12-24 — three ways in, 26 new ideas, corrected claims (release 2026.12.1)

- **What changed for you:** you can now ask for the ideas that fit one task, before you start it. In
  Claude Code the collection installs as a plugin; the prompts you already pasted still work. Three
  corrections change what a project should do first:
  - **Shorter prompts are for strong models.** If you cut instructions that a smaller model reads, look
    at them again (our reading).
  - **For something you build, start with the strongest model** and make it cheaper once a check shows
    no loss. "Fast model first" is his habit for his own chat questions.
  - **The exceptions example was read backwards.** The long loader full of checks is his parody of
    what agents write; the short one is the good one.

  If one of the three touches your project, run the review again. Otherwise there is no need.
- **Why:** we checked every idea file again against his posts, talks and pictures, and the review
  asked for too much at once.
- **Changed, how you use it:**
  - Three ways in, in the same words everywhere: a task at hand, a project review, browse or ask. The
    README is shorter; details of the review are in [docs/review.md](docs/review.md), with what the
    agent can see and how to limit it.
  - The plugin has two skills, `ideas` and `review`. They replace the skill in
    `.claude/skills/karpathy-ideas`; a copy you made of it still works.
  - The review asks you three questions first: what the code is for, what went wrong lately, and what you
    would do if it were possible. It then reads a few whole sessions before it counts. It always
    measures three things: whether tools enforce your rules, whether a person still reviews and
    understands the code, and what agents may run and read. It asks the rest when something points to
    them; say "ask all 17" to have every question measured.
  - Every idea file now says under its title that it is unofficial and that the Apply steps are ours.
  - A question ("what does he say about ...") now searches the idea files, remarks in their Context
    parts included.
  - A proposal says where the change lives and when to undo it. The agent drops a "do" it would not
    defend before you read it, times a new check before it states the cost, and names the cheap check
    that would show a fault nobody sees. New possibilities come apart, as "Worth a try".
  - The record is written also when you apply nothing. A check that is wrong goes to you: the agent
    neither obeys it nor changes it.
  - A field report may say where a change lives (`lives_in`, optional). Old reports stay valid.
- **Moved or gone** (if a file of yours links the old name):
  - `2025-10-13-ai-contribution-disclosure-policy` is now
    [2026-01-31-ai-contribution-disclosure-policy](ideas/2026-01-31-ai-contribution-disclosure-policy.md).
  - `2026-01-12-skill-read-papers-from-tex-source` is now
    [2026-01-29-skill-read-papers-from-tex-source](ideas/2026-01-29-skill-read-papers-from-tex-source.md).
  - `2026-06-23-claude-tag-third-llm-ux` is retired: the post it rested on is no longer online.
  - The page for "joined Anthropic" is now [Wikipedia](https://en.wikipedia.org/wiki/Andrej_Karpathy).
- **Corrected claims:**
  - [Models write over-defensive error handling](ideas/2025-10-08-models-over-defensive-about-exceptions.md): read backwards, see above.
  - Fast model first: only for your own questions; in his demo, other vendors found the bug too.
  - Shorter prompts: for the strongest models (our reading, see above).
  - Expect silent failure: his recipe starts with a long look at the data, before any model code.
  - When the prior overwhelms the likelihood: his picture has two circles of very different size,
    and the model said they are the same.
  - Plan in text, then illustrate: a second model's check is a hint, not proof.
  - Asking an AI is asking the average labeler; skilled ones answer only in some fields.
  - Sleeper agents: the paper showed that a poisoned model stays poisoned. Poisoning through web text
    was his worry, not a result.
  - Leaderboards: he called the OpenRouter rankings promising, not ready.
  - A shared house voice of LLMs: the cause we gave was our guess, and is gone.
  - Work that needs almost no action from you (JIT): new title; the advice that is ours is marked.
  - The march of nines: about 30 minutes, not 40. 1960s computing: the chip-factory comparison is
    loose, not failed.
  - Claws: "do not compete with each other" was about MCP and command-line tools, and is gone.
  - Cheaper software: everything from June 2026 is gone, with its source.
  - Token throughput: the twenty-minute runs over ten checkouts are Peter Steinberger's setup.
  - Scoring with a rubric: he took his site down for a time; put the caveat on the chart itself.
  - Land or water: a model that answers "water" over most of the globe still scores 81%.
  - HackerTube: Claude filtered by links; it did not remove them.
  - New limits: autoresearch gains do not always carry over to a larger model; do not write your own
    cryptography; ask for rule violations in a separate step after the work.
- **Checklist impact:** all questions gained an "Ask when" line, and the procedure is shorter. On a
  revisit: re-ask A3 where a cheap model was chosen before a check, A1 where instructions of a smaller
  model were cut, and look at "no cost seen" skips for a cheap check that would show a silent fault.
  New ideas by question:
  - A1: 2019-04-25-look-at-exactly-what-goes-into-the-model,
    2024-02-20-measure-the-token-cost-of-your-formats.
  - A3: 2023-05-23-get-the-best-result-first-then-cut-the-cost,
    2025-07-18-check-the-model-id-in-agent-code.
  - A4: 2023-05-23-brief-it-like-a-contractor-who-cannot-email-back.
  - B1 and B3: 2026-03-04-repeat-noisy-measurements. B3: 2024-06-09-say-what-you-expect-before-you-run-it,
    2026-01-31-log-failed-experiments.
  - B4: 2025-12-31-review-every-intervention-until-zero.
  - B6: 2022-10-29-count-the-full-cost-of-every-part, 2026-07-03-delete-features-code-is-nearly-free.
  - Procedure: 2019-04-25-expect-silent-failure-and-build-up-in-steps,
    2016-09-07-one-contribution-not-a-laundry-list, 2026-04-30-ask-what-was-impossible-before,
    2026-02-06-count-your-frustration-as-an-eval-signal.
  - No question; found by task or theme: 2014-09-02-measure-your-own-accuracy-on-the-task,
    2016-12-19-learn-the-layer-under-your-tool, 2017-11-11-the-dataset-is-the-source-code,
    2024-07-10-if-then-else-monster, 2024-09-08-build-tools-like-a-calculator,
    2024-10-02-input-optional-product, 2025-02-05-models-need-tokens-to-think,
    2025-02-27-transcribe-the-image-first, 2026-03-09-shared-results-board-for-agents,
    2026-03-20-arrange-the-work-once-and-leave-the-loop, 2026-04-30-design-the-spec-with-the-agent.
  - Renamed, no new idea: 2026-01-29-skill-read-papers-from-tex-source,
    2026-01-31-ai-contribution-disclosure-policy.

## 2026-12-21 — where other agents keep their logs (no new ideas)

- **What changed for you:** if you use Codex, the review now says where its session logs are. If
  you use Cursor, it says which numbers may be missing. There is no need to run the review again.
- **Why:** an outside review found that "measuring from session logs" described Claude Code only.
- **Changed:** the measuring part of the checklist names Codex's log folder and usage records, and
  says to write "not shown" where a log does not hold a number. Log entries now start with "What
  changed for you" (added to the three before this one).
- **Fixed:** we checked seven early posts (2023-12 to 2024-12) against their full text.
  - [LLMs need the practice problems of a textbook](ideas/2025-01-30-textbooks-exposition-worked-problems-practice.md):
    he said exercise pages move billions of dollars, not billions of weights.
  - [An LLM judge gets gamed](ideas/2024-08-07-rlhf-is-just-barely-rl.md): the limit on steps
    differs between his 2024 post and his 2025 interview; the file now gives both.
  - Steps and remarks of ours in eight more idea files are now labelled "Our reading"; two numbers
    of ours (one afternoon, three months) are gone from the 80/20 idea.
- **Checklist impact:** procedure only (measuring from session logs); no question changed.

## 2026-12-05 — the checklist argued against itself (no new ideas)

- **What changed for you:** the checklist proposes less where an idea does not fit your project,
  and it now asks whether an agent can change the test it is judged by. Run the review again if
  you use agents that write or edit tests.
- **Why:** we applied his [argue the opposite](ideas/2026-03-28-ask-llm-to-argue-the-opposite.md)
  idea to the checklist itself. A fresh agent, given only the checklist, the idea files and the 16
  field reports, argued against every item; we checked each claim against the reports and the
  ideas. Of 17 items, 9 answered their strongest counter-case only in part. Several "failed" or
  "stopped holding" reports came from an item applied to the wrong thing: B3 as a usage log, A4
  graded by the peak of large packages, B7 applied to every ruling. One more case had no answer:
  an agent can make a check pass by changing the check.
- **Changed:** one or two sentences per item, each traced to an idea, the rest marked "Our
  reading".
  - A3: one strong model everywhere is not a gap without a measured cost or weak answer.
  - A4: a large, high-stakes task is his exam case; judge the scope line on quick tasks.
  - A6: where the sources fit in one context, give them whole; a compiled page is worth its
    upkeep only where they do not.
  - B1: his program.md names the judge file read-only. The item now asks whether an agent can
    change the check it is judged by (changed tests, goldens, baselines, allow-lists, new skips),
    and reads a check that suddenly passes as a reason to read the diff.
  - B3: without performance work the question does not apply; a usage log is not the loop.
  - B5: count reviews by an agent and by a person apart.
  - B7: his case was one argument worked on for hours; measure the decisions of that weight.
  - B8: his connect-your-tools idea pulls the other way; the two meet in an agent with scoped
    credentials that has some of the three parts, not all.
  - C3 stays as it is: no idea of his backs the counter-case.
  - Outside review fixes: Apply steps of ours that read as his are now labelled "Our reading"
    in 51 idea files, two Context lines corrected (game map, HackerTube), one number of ours
    removed (RSS reader).
- **Checklist impact:** A3, A4, A6, B1, B3, B5, B7, B8 (no idea's claim changed). On a
  revisit: re-check B1 for checks an agent changed, and re-grade A3, A4, B3, B5 and B7 where the
  record graded them on the cases above.

## 2026-11-28 — X sweep 2026-11-05 to 11-28

- **What changed for you:** two new ideas to read. The checklist is the same, so there is no need
  to run the review again.
- **Sources covered:** X posts and replies 2026-11-05 to 2026-11-28 (profile Posts and Replies
  tabs, 10 items). Bearblog, GitHub repos and gists, Hacker News, and talks: nothing new since
  2026-11-07. A top-up of 2026-11-29 to 12-05 found nothing new on X or Bearblog.
- **Added:** 2 ideas. The collection now has 205 ideas (146 practice, 59 view).
  - [Let an agent turn public data into a game map you can browse](ideas/2026-11-26-turn-public-data-into-a-game-map.md)
    (practice)
  - [A whole country as a digital twin](ideas/2026-11-27-a-country-as-a-digital-twin.md) (view)
- **Changed:** [Build a bespoke app in a weekend by only talking to Claude](ideas/2026-11-01-hackertube-weekend-app.md)
  gets two sources in `also` and a Context line on the TristanTube viewer.
- **Superseded:** none.
- **Not added:** four replies with no idea (praise of other people's work, a space-habitat aside,
  a one-word reply).

### Checklist impact

No change to [checklist.md](checklist.md) with this sweep.

- `2026-11-26-turn-public-data-into-a-game-map`: none: task-level.
- `2026-11-27-a-country-as-a-digital-twin`: none: view.

## 2026-11-16 — recommend by the cost seen, a "retired" outcome (no new ideas)

- **What changed for you:** the review recommends a change only for a problem your project has
  already had, and says what the change costs you each week. Run it again if you applied rules
  that nobody follows; it can now propose to retire them.
- **Why:** two field reports from one real revisit (issues 10 and 11). The review graded each gap
  against the idea, not against a cost in the project, and wrote "do" on every gap; four applied
  rules did not fit, and one was removed the same day. Rules applied at the first review that
  nobody followed could only read as "apply it again". The report format refused proof for items
  applied at an earlier review. C1 counted lines that left; by sentence there were nearly twice as
  many.
- **Changed:**
  - Step 4: the Recommendation line gives its reason, what the change prevents here (the cost
    already seen in the project's own runs) and what it costs the owner each week. With no cost
    seen, recommend later or skip (our reading of verification, not generation, is the
    bottleneck).
  - The step 2 prompt first drops each "do" whose reason the agent would not defend if the owner
    pushed back, never because it expects a check to fail, and says which (our reading of subtle
    conceptual mistakes: agents are too agreeable).
  - A revisit offers an applied rule that nobody followed two ways, retire it or apply it again,
    each with its trade-off (our reading of system prompt learning and code like bacteria). The
    record and the field-report format gain the outcome `retired`; `proof` may describe a change
    applied at an earlier review.
  - B2 and B8: prefer a deny that names the alternative over an ask the owner must answer.
  - A1 asks which files each kind of session loads where it starts.
  - C1 lists and judges each sentence or clause that left, not each line.
  - Subagents that measure: the parent saves their findings to a file before any choice or
    compaction. Measuring logs: count one API call per message id.
  - Before release, fresh agents ran the new wording on samples. A gap with a cost seen got "do"
    with both reasons, and a gap with none got "later", in 3 of 3 runs; before the sentence on
    risks that look large, one run in 3 wrote "do" on a risk with no cost seen. Step 2 in a new
    session that held only the step 1 report handled the "do" items, applied nothing else and
    wrote the record (4 of 4).
- **Checklist impact:** procedure (steps 2, 4 and 8, the revisit, measuring logs), plus lines in
  A1, B2 and B8, and C1 in `corrections.md` (no idea changed). On a revisit: re-check applied rules
  nobody followed (retire or apply again), and re-measure A1 per kind of session.

## 2026-11-15 — read from disk, closed items, a repair that stays a repair (no new ideas)

- **Why:** a check on a fresh machine and four field reports found procedure faults of ours. In
  Claude Code a web fetch handed the reviewing agent a smaller model's summary of the checklist,
  not the checklist. A proposal the owner skipped came back at the next review. A repair proposed
  more than the repair, and C1 missed the rules the old limits added. Records had no fixed shape.
  The step 2 prompt applied every "do" at once.
- **Changed:**
  - The README step 1 prompt and `llms.txt` download the files with `curl` (or a clone) into a
    temporary folder, read them from disk and delete them when done. The README says step 1
    reads the user-level agent files and the session logs for the project.
  - Step 2 works on a branch or after a backup, one proposal at a time, and stops at the first
    failing check.
  - A skipped or declined proposal is closed: it comes back only for a new idea or a changed
    measurement. An owner's decision that differs from an idea is recorded and graded "owner's
    choice". Step 8 gives the record a template.
  - A revisit re-measures only what a correction or a log entry's impact names, the waiting and
    stopped-holding items, and the measurements that may have moved; the rest gets one line,
    "unchanged since".
  - C1: compare the review date with the publication window and recognise a project by the log
    entry its record names; list the rules the old limits added (no compaction, 500 lines, 200k
    tokens) with the neutral wording as the option; remove the size check before putting lines
    back; list lines that moved with no pointer; look at the files each role loads where it
    starts; record a repair made by another project. A repair proposes the repair; other gaps get
    one line each.
  - A2 defines tokens re-read (the context at the first reply after each wake-up, summed); A6
    asks about stale pointers and contradictions (the knowledge-base idea's lint); B2 counts each
    distinct rule once, matches each tool call to its result and reviews a new check before
    trusting it; B8 tells a classifier's approval from a person's. The README tip names fresh
    subagents for the measuring when the owner compacts.
  - For Claude Code projects, the procedure quotes Anthropic's documentation, labelled as the
    vendor's: path-scoped rules in `.claude/rules/` (A1, A5), what a compaction keeps of invoked
    skills (A2, A5), and `/usage`, `/context` and the prompt cache (A2). None is a gap by itself.
  - Step 4: every Idea line has the title and the full link, even when two proposals share an
    idea (a fresh agent wrote "same as proposal 1").
  - Before release, fresh agents ran the new prompts. With web tools on, the agent read
    `checklist.md` from disk; the prompt as published before worked from a web-fetch summary.
    "Apply none", then a revisit: the skipped items stayed closed, and the revisit re-measured
    far fewer questions. Step 2 stopped at a seeded failing check. A damaged project got the
    repair only.
- **Checklist impact:** procedure, plus Ask lines in A2, A6 and B8 (no idea changed). On a
  revisit: re-measure A2's tokens re-read, A6 and B8 with the new lines; re-check C1 only if the
  record does not list it; skipped items stay closed.

## 2026-11-15 — A2 neutral between compaction and a new session (no new ideas)

- **Why:** two lines of ours leaned a review toward fresh sessions. One was in the fresh chat per
  topic idea's "Our reading" ("keep one session per task ... do not trust automatic
  compaction"); the other was A2's procedure note ("make a fresh start cheap, so it gets
  chosen"). His idea is about chat apps. He keeps earlier text when it helps and calls a new
  conversation an implementation detail.
- **Changed:**
  - The idea's "Our reading" and A2 now treat a compaction with a written handoff and a new
    session as two ways of managing context.
  - A2 asks what a new session spends to learn the state. The review reports the measured cost
    of each way, and the owner chooses.
  - What holds either way stays: write the decisions, the state and the open items to a file
    first.
- **Checklist impact:** A2. On a revisit, a project that chose one way for our old reason
  re-checks the choice against its own numbers.

## 2026-11-15 — one review prompt (no new ideas)

- **Why:** a first review and a revisit had two long prompts, and a correction such as C1 reached
  only people who copied a new one. The prompt to paste should be short; the procedure should
  live in the collection.
- **Changed:** README "Try it" has three steps. Step 1, review, is one short prompt for the first
  time and every later time. `llms.txt` routes it: with no record (`docs/karpathy-ideas.md`) the
  agent does a first review and changes nothing; with a record it does a revisit, reading
  `corrections.md` and the newer log entries first. Either way it says which path it took and
  why. Step 2, apply, applies what the agent recommended (or the proposals you name); it keeps
  each proposal's "Done when" and checks, and the yes before any file outside the project, and
  writes the record as the checklist's step 8 says. Step 3 shares a field report, as step 4 did.
  The record is now written in step 2; step 8 gained what the step 2 prompt used to list, and a
  first review names the newest correction as covered. The re-run notice now says to run the
  review prompt again. Field report `run` values keep their names (`step3` is a revisit). The
  older prompts still work: their files and links are unchanged. The old step 1 prompt listed the
  parts of a proposal; without it, fresh agents dropped some parts, so step 4 of the procedure now
  gives the report format as a template. Before release, a fresh agent ran the new prompt on a
  project with no record (first review) and on a damaged and an undamaged project with a record
  (revisit), and the old step 3 prompt once on the damaged one.
- **Checklist impact:** procedure only. Step 4 gives the report format as a template; step 8
  lists what the record holds; "On a revisit" and `corrections.md` no longer name README step 3.
  No question changed.

## 2026-11-15 — corrections part, and items that guide (no new ideas)

- **Why:** a project that applied the old size limits keeps what they cut until someone repairs
  it, and a revisit had no fixed place to find such errors. The checklist also mixed his ideas
  with rules of ours; it should guide a model through his ideas and leave choices to the owner.
- **Changed:** a new [corrections.md](corrections.md) (ours). Its entry C1 covers the size limits
  published from 2026-11-09 to 2026-11-15: how to recognise them in a project, how to find what
  left (the record, then the git history of each always-loaded file since the review), and what
  to propose. The README step 3 prompt, the checklist's revisit paragraph and `llms.txt` read it
  first, and the record names the corrections checked. README and `llms.txt` ask whoever ran the
  review in those dates to run step 3 again. Every checklist item now has the same parts: his
  idea (its summary, with the link), what it looks like in a project, questions with what to
  measure, and only the trade-offs his ideas name; anything of ours is marked "Our reading".
  Proposals are options for the project's owner. Before release, a fresh agent ran step 3 on a
  damaged and an undamaged sample project. After an outside check, more wording changed:
  - B8 and C1 propose their trials and run them only with the owner's yes;
  - Apply lines that cut (context engineering, shorter prompts, system prompt learning, and the
    README) keep their counterweight, and the review and prune steps he did not name are marked
    "Our reading";
  - two observations of ours are labelled;
  - A5 links the agent research org idea.
- **Checklist impact:** every item reshaped (A1 to A6, B1 to B8, C1 to C3); the questions did
  not change. C1 in corrections.md. On a revisit, read corrections.md first and check C1.

## 2026-11-15 — size limits of ours removed (no new ideas)

- **Why:** the procedure part gave "starting thresholds" (12 KB per file loaded at start, 15 KB
  in total, 50k tokens at the first call, 500 lines a package, no compaction). They came from one
  person's five projects, and no measurement showed that they help. His ideas name no numbers.
  Applied as limits, they led agents to cut lines that drive behaviour.
- **Changed:** the thresholds are removed. A gap is now graded against the project's own runs.
  Items that cut, move, delete or forbid must name, for each line that leaves the always-loaded
  files, the behaviour that shows it still holds. A1 and A5 now choose by need and staleness,
  not by size, following the context engineering idea ("too little context hurts, and so does
  too much"). The validator now refuses a limit in `checklist.md` without a source. B8 says to
  keep the single U+FE0F and the U+200D that normal emoji use. Before each release, a fresh
  agent applies each item that cuts, deletes or forbids to a prepared sample, and a check looks
  for the intended effect and for the harm (A1, A5, B6 and both parts of B8 passed).
- **Checklist impact:** A1, A2, A4 and A5 have no numeric limits. On a revisit, re-check any item
  applied to meet one of the old limits: list what it cut, and confirm that the behaviour each
  cut line drove still holds.

## 2026-11-10 — B4 links the autonomy slider (no new ideas)

- **Why:** sessions started from a handoff began work before the owner answered, in several
  projects. Our procedure note told start lines to wait; it was easy to miss, and a handoff's
  "next step" read as an order.
- **Changed:** B4's Check now traces the wait to Karpathy's autonomy slider: the owner sets how
  much each kind of session does alone, and the review checks what sessions started from a
  handoff did before the owner's first answer. The procedure note no longer adds its own wait
  rule, and handoffs carry "open items" instead of "next step" (also in the fresh chat per
  topic idea's "Our reading" step).
- **Checklist impact:** B4 wording. On a revisit, re-measure B4.

## 2026-11-10 — field reports through GitHub issues (no new ideas)

- **Why:** feedback from reviews was collected by hand, session by session. A fixed report
  shape lets reviews from any project be counted and compared.
- **Changed:** a new procedure page (ours), [docs/field-reports.md](docs/field-reports.md): the
  report schema, three sharing levels, what never to include, how reports are used, CC BY 4.0
  and deletion. A "Field report" issue form and a checker script. The maintainer checks
  reports in batches from time to time: a valid report is collected and closed (`collected`),
  an invalid one gets `needs-fix` and one comment. README step 4 (optional) gives the prompt that drafts a
  report and posts it only after the user's yes. Steps 1 to 3 did not change.
- **Checklist impact:** none.

## 2026-11-09 — procedure fixes from a large multi-repository setup (no new ideas)

- **Why:** a review of a large agent setup (several repositories, a manager session with
  workers) gave feedback on steps 1 and 2.
- **Changed:** the checklist's procedure part (ours) defines "project" for a setup without one
  repository; counts skill descriptions and tool listings at start, each file once; opens an idea
  file only when its index summary is not enough; adds two counts (wake-ups of a long session
  times its context, for A2; rules in prose against rules enforced, and hooks never wired, for
  B2); tests guard hooks against heredocs; caps only files loaded at every start; accepts a diff,
  or a summary with a file path, as "the exact text"; and lets a setup without a repository keep
  its record file elsewhere. README steps 2 and 3 follow.
- **Checklist impact:** no question changed. On a revisit, re-measure A1, A2 and B2 with the new
  counts.

## 2026-11-09 — checklist and prompts from five project reviews (no new ideas)

- **Why:** fresh sessions reviewed five projects with the checklist and gave feedback. Reviews
  by the session that built a project had marked questions "no gap" that a fresh, measuring
  review found to be gaps (one to four per project).
- **Changed:** the README step 1 and step 3 prompts ask to measure every question and not to
  judge from memory, and step 3 also proposes applied items that stopped holding. The README tip
  says to review in a fresh session.
- **Checklist impact:** wording of the Checks for A1 (handoff and state files read at start;
  what the first reads add), A6 (a compiled page for an append-only log), B2 (count rules not
  followed), B3 (a headline number never measured), B8 (subagents included; no shell for an
  agent that reads web pages) and C2 (does not apply when the product runs no AI). The procedure
  part (ours) adds: review in a fresh session, the grade "partial gap", measuring from session
  logs, starting thresholds for A1, A2, A4 and A5, revisit rules, and applying shared
  user-level changes one project at a time. The README opens with why, what you get and a
  prompt to try. No new ideas. On a revisit, re-measure A1, A2, A4, A5, A6, B2, B3, B8 and C2.

## 2026-11-08 — 2025 X sweep

- **Sources covered:** X posts and replies 2025-01-01 to 2025-12-31 (full sweep of the profile
  Posts and Replies tabs).
- **Added:** 46 ideas, among them evaluating models through games, invisible Unicode prompt
  injection, agent security, verification as the bottleneck, bacterial code, writing research
  for LLM readers, finetuning small models for one pipeline step, and synthetic tasks that teach
  a small model a skill. The collection now has 203 ideas (145 practice, 58 view).
- **Enriched:** 63 existing ideas got 2025 sources in `also`, Context lines or Apply steps.
  Where a 2025 post raised an idea earlier than its file date, the file keeps its name and gets
  a "First raised on" line.
- **Merged or dropped:** 8 drafts were merged into existing ideas (duplicates and thin views);
  3 were dropped as off-topic or too thin to use.
- **Superseded:** none. Possible changes of mind (vibe coding, RL as one layer among others)
  read as refinements; they are noted in Context.

### Ideas added in this sweep

Grouped by kind, then by main theme.

#### Practices

- agentic-coding: [Build a small app in a language you do not know, one chat step at a time](ideas/2025-03-23-build-an-app-in-a-language-you-do-not-know.md); [Write boring code with NASA-style rules](ideas/2025-04-06-write-boring-code-with-nasa-style-rules.md); [Write small, modular, copy-paste code like bacteria do](ideas/2025-07-05-write-code-like-bacteria.md); [Ask an LLM whether a library function exists, and give it docs for new tools](ideas/2025-11-25-ask-an-llm-if-a-function-exists.md)
- verification: [Evaluate models by making them play each other](ideas/2025-02-01-evaluate-models-by-making-them-play-games.md); [Leaderboards get gamed; watch real usage](ideas/2025-04-30-leaderboards-get-gamed-watch-real-usage.md); [Verification, not generation, is the bottleneck](ideas/2025-06-04-verification-not-generation-is-the-bottleneck.md); [Read a few cases in depth, not only dashboards](ideas/2025-07-14-study-a-few-cases-not-dashboards.md)
- context-and-prompting: [Pack your project into one prompt for a quick, scoped question](ideas/2025-02-14-package-repo-into-one-prompt.md); [For deep reading, put the whole text in the context window](ideas/2025-10-01-put-the-whole-text-in-context-not-rag.md)
- output-and-reading: [Write new knowledge for AI readers, not as a PDF](ideas/2025-07-10-write-research-for-llms-not-pdf.md); [Plan in text first, then ask an image model to illustrate, and re-roll](ideas/2025-11-23-plan-in-text-then-illustrate-with-an-image-model.md)
- agent-native-software: [Let an agent find your local devices and build a better control app](ideas/2025-12-28-let-an-agent-reverse-engineer-your-home-devices.md)
- security-and-dependencies: [Invisible Unicode characters can smuggle data and prompts into an LLM](ideas/2025-02-12-invisible-unicode-can-hide-prompts.md); [Agent security is the wild west](ideas/2025-06-16-agent-security-is-the-wild-west.md); [A quoted tilde is not expanded, so check an agent's delete commands](ideas/2025-08-31-quote-paths-and-check-agent-rm-commands.md); [Measure a project's weight with its lockfile, and rewrite heavy parts small](ideas/2025-10-14-count-dependencies-with-the-lockfile.md)
- learning-and-education: [Make a long from-scratch intro to your own field](ideas/2025-02-07-make-a-from-scratch-intro-in-your-own-field.md)
- research-and-training: [Finetune a small model to narrow the scope of one pipeline step](ideas/2025-10-01-finetune-small-model-for-narrow-scope.md); [Give a model an identity with synthetic conversations, and make them diverse](ideas/2025-10-21-give-a-small-model-an-identity-with-synthetic-data.md); [Teach a small model a skill with a synthetic task that spreads the reasoning](ideas/2025-10-24-teach-a-small-model-a-skill-with-a-synthetic-task.md); [Do not split train and test with positive and negative seeds](ideas/2025-12-09-do-not-split-train-and-test-with-seed-sign.md)

#### Views

- agent-native-software: [Building a web app is like assembling IKEA furniture; make it just work for AIs](ideas/2025-03-27-web-app-stack-is-ikea-furniture.md); [Either the automation adapts, or the world does](ideas/2025-06-05-automation-meets-the-task-or-the-task-meets-it.md)
- llm-psychology: [A good assistant skips the lecture and the flattery](ideas/2025-01-02-llm-personality-no-lectures-no-flattery.md); [Tic-tac-toe is harder for LLMs than it looks](ideas/2025-04-27-tic-tac-toe-is-harder-for-llms-than-it-looks.md); [When the prior overwhelms the likelihood](ideas/2025-06-11-when-the-prior-overwhelms-the-likelihood.md); [Slop is data that does not help a world model; it is regretted attention](ideas/2025-11-22-slop-is-regretted-attention.md)
- learning-and-education: [People may train their minds the way they go to the gym](ideas/2025-01-17-minds-like-muscles-and-the-gym.md); [Agency matters more than intelligence, and is scarcer](ideas/2025-02-24-agency-matters-more-than-intelligence.md); [Learn the physical lens of computing](ideas/2025-05-06-learn-the-physical-lens-of-computing.md)
- research-and-training: [Filtering synthetic data is crude reinforcement learning](ideas/2025-01-27-synthetic-data-and-rl-are-one-loop.md); [What is the best possible pretraining data?](ideas/2025-06-20-what-is-the-best-pretraining-data-stream.md); [The bitter lesson as "turn the crank"](ideas/2025-06-26-the-bitter-lesson-turn-the-crank.md); [Making a model know your own data is still research; use retrieval for now](ideas/2025-10-13-making-a-model-know-you-is-still-research.md); [Pixels may be better LLM inputs than text tokens](ideas/2025-10-20-pixels-may-be-better-llm-inputs-than-text.md); [Text diffusion is a bidirectional transformer that re-masks a token canvas](ideas/2025-10-20-text-diffusion-is-bidirectional-denoising.md)
- ai-progress: [Three breakthroughs so far; autonomous agents need a few more](ideas/2025-02-18-three-breakthroughs-more-leaps-needed.md); [Bigger pretraining improves everything a little, and is hard to point to](ideas/2025-02-27-bigger-pretraining-helps-everything-a-little.md); [Move AI predictions to betting markets](ideas/2025-04-04-move-ai-predictions-to-betting-markets.md); [Prompting was the unlock he missed in 2015](ideas/2025-05-25-prompting-was-the-unlock-he-missed.md); [Generated video can be optimised directly](ideas/2025-06-02-video-generation-is-directly-optimizable.md); [Recursive self-improvement has already begun](ideas/2025-06-30-recursive-self-improvement-is-already-underway.md); [AGI means a feature-complete remote worker; society-wide deployment is ASI](ideas/2025-10-21-agi-means-a-remote-worker-diffusion-is-asi.md); [A cheap AI shortcut can stop you before the deeper work](ideas/2025-11-10-cheap-shortcuts-stop-deeper-work.md); [One big neural net can replace a hand-written stack, if data and compute scale](ideas/2025-11-12-one-neural-net-replaces-the-handwritten-stack.md)

### Checklist impact

Changes to [checklist.md](checklist.md) with this sweep:

- **B8 (new):** "What may agents run and read?", built from agent security, invisible Unicode
  and quote rm paths.
- **B5:** new link to verification, not generation, is the bottleneck.
- **B6:** new link to count dependencies with the lockfile; the Check now says lockfile lines
  are a quick count.
- No other question changed (A1 kept its links).

Each added idea and the question it touches. "none: task-level" is a practice for one task,
not a project review; "none: view" is a view with no Check.

- **A3** (which model does which work): leaderboards get gamed; finetune a small model for
  narrow scope.
- **A4** (scope and depth): pack your project into one prompt.
- **A6** (knowledge readable by agents): put the whole text in context; write research for
  LLMs; ask an LLM if a function exists (keep library docs as markdown in the repo).
- **B3** (one number): read a few cases, not only dashboards.
- **B5** (human review): verification is the bottleneck; boring code with NASA-style rules.
- **B6** (dependencies): count dependencies with the lockfile; write code like bacteria.
- **B8** (what agents may run and read): invisible Unicode; agent security; quote rm paths.
- **C1** (can agents use it): web app stack is IKEA furniture (a view).
- **none: task-level** (8 practices): build an app in a language you do not know; evaluate
  models with games; plan in text, then illustrate; let an agent reverse-engineer home devices;
  a from-scratch intro to your field; give a small model an identity; teach a small model a
  skill with a synthetic task; do not split train and test by seed sign.
- **none: view** (the other 23 views): no lectures or flattery; minds like muscles; synthetic
  data and RL are one loop; three breakthroughs; agency over intelligence; bigger pretraining
  helps a little; tic-tac-toe is hard for LLMs; betting markets; physical lens of computing;
  prompting was the unlock; video is directly optimisable; automation meets the task; prior
  overwhelms likelihood; best pretraining data; bitter lesson; recursive self-improvement;
  making a model know you; pixels as inputs; text diffusion; AGI as a remote worker; cheap
  shortcuts; one neural net; slop is regretted attention.

## 2026-11-08 — README step 2 prompt (no new ideas)

- **Changed:** the step 2 prompt in the README now asks the agent to list every "Done when"
  before any change, apply all proposals, and report once at the end. It asks for the owner's
  yes only before a change to files outside the project (user-level instructions, skills or
  settings). A test in another project showed that the old prompt did not make an agent pause
  between items.

## 2026-11-07 — first release

- **Sources covered:** X posts and replies 2026-01-01 to 2026-11-04 (full sweep); the
  most-liked X posts 2023 to 2025; both blogs (karpathy.bearblog.dev, karpathy.github.io);
  GitHub repositories and gists; Hacker News comments since 2025; talk transcripts 2025-2026.
- **Ideas:** 157. Duplicate files from parallel drafting were merged into one file per idea,
  dated by the earliest source, with the other sources in `also`.
- **Superseded:** two 2025 views on autocomplete and agent use, replaced by his December 2025
  move to agent coding.
- **Not yet covered:** a full sweep of X posts and replies from 2025 (planned).
