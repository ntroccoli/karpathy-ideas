# Project checklist

Questions to ask about any project, each built on Karpathy's ideas. They belong to way 1 of the three
ways to use the collection: [a one-time check-up, browse or ask, or a task at hand](README.md). The
check-up itself follows [check-up.md](check-up.md) and starts from his ideas; these 17 questions are
measured as well when the person asks for them ("ask all 17"). The checklist guides you through his
ideas; it does not set rules of ours. Each item has the same parts:

- **Ask when:** what makes the question worth asking here. The trigger is ours. B2, B5 and B8 are
  always asked.
- **His idea:** the idea's one-line summary from `index.md`, with the link. The summary is in
  our words; the idea file has his quote and the source.
- **In a project:** what the idea looks like in a project.
- **Ask:** questions to ask of this project, each with what to measure.
- **Trade-off / when not:** only what the idea or its context says. Anything that goes further
  is marked "Our reading" with its evidence.

The questions and their wording are ours. [How to run it](#how-to-run-this-checklist) is at the
end: read that part first.

## A. Agent setup and token use

1. **What does every agent session load at start?**
   - Ask when: a session missed a rule that is written down, or what it reads before it starts to
     work has grown.
   - His idea: [context engineering](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-06-25-context-engineering.md):
     the skill is filling the context window with the right information for the next step, plus
     specs, tools and workflows, not polishing one prompt. Also
     [shorter prompts](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-11-01-shorter-prompts-fewer-bits.md):
     strong models get the point from fewer words, and too many requirements can hold the model
     below what it would do on its own. And
     [look at exactly what goes into the model](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2019-04-25-look-at-exactly-what-goes-into-the-model.md):
     inspect the input at the last point before the model call; every earlier view can hide a bug.
   - In a project: instruction files, skills, and handoff or state files that every session reads
     at start, user-level ones included. A skill counts with its description at start and with
     its body when read. Topic lessons that only some sessions need sit in a file every session
     loads.
   - Ask: What does the model get? Read one real session start, or one real request of the
     product, in full, and note what is stale, doubled or cut. What loads at every start? Measure
     it in tokens, not bytes: the context at the first call, then what the first reads add
     ([formats differ in tokens](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2024-02-20-measure-the-token-cost-of-your-formats.md)).
     Which parts serve only some topics? Measure the sections that name one topic, and how often
     sessions need them. Which files does each kind of session load where it starts? Measure them
     per kind, for example a coordinator and its workers: a session started in another folder may
     load other instruction files and another memory store.
   - Trade-off / when not: too little context hurts, and so does too much (context engineering).
     The shorter prompts idea is about strong models (Anthropic period). Our reading: do not cut
     what a smaller model still needs. More context helps where intent is hard to put in few words:
     rambling into voice mode.
2. **Do sessions run long across topics?**
   - Ask when: one session covered unrelated topics, a compaction came in the middle of a task, or
     a long session is woken many times.
   - His idea: [fresh chat per topic](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-02-27-fresh-chat-per-topic.md):
     old context distracts the model and costs more per token, so reset when the topic changes;
     the lasting fix is context managed by the agent.
   - In a project: one session carries several unrelated topics, or a long-lived session is woken
     many times and re-reads its whole history each time.
   - Ask: How long do sessions run, and how many unrelated topics does one cover, the session you
     run in included? Measure the first and last timestamp, compactions and topics per session.
     How often is a long session woken, and what does it re-read? Measure the context at the first
     reply after each wake-up, summed. What does a new session spend to learn the state? Measure
     the tokens its first reads take.
   - Trade-off / when not: he keeps earlier text when it still helps. He called a new conversation
     probably an implementation detail; the real answer is context managed by the agent, with
     memory. He spoke about chat apps. Our reading: for coding agents, a compaction with a written
     handoff and a new session are both ways of managing context. Report the measured cost of
     each; the owner chooses.
3. **Which model does which work?**
   - Ask when: an answer was weak and redone, a usage limit or a bill hurt, a new model came out,
     or the project's own code calls a model.
   - His idea, for questions you ask: [fast model first](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-02-27-fast-model-first-thinking-model-for-hard.md):
     know which model and tier you use; start fast, move to a reasoning model for hard code and
     math, and compare several vendors. For something you build and run many times, the reverse:
     [the best result first, then cheaper](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2023-05-23-get-the-best-result-first-then-cut-the-cost.md):
     start with the strongest model until the task works; only then try smaller models.
   - In a project: the strongest model searches, reads and summarises; a fast model gets the hard
     design work; a cheap model was chosen before anyone knew what a good result looks like.
   - Ask: Which model does each kind of work? Measure the model per session, subagent or app role,
     with its tokens, and the retries after a weak answer. Was a cheaper model chosen after a
     check showed no loss? Which own test cases are rerun when a new model comes
     ([keep your own evals](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-11-18-go-talk-to-the-model-private-evals.md))?
     Which model ids are in the code? Compare each with the one you meant
     ([check the model id](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-07-18-check-the-model-id-in-agent-code.md)).
   - Trade-off / when not: thinking models help most on hard math and code; for simple questions
     they only add waiting time. Model names date fast; the habit does not depend on them. Our
     reading: one strong model everywhere is not a gap unless a measured cost or a weak answer
     comes with it.
4. **Do requests state scope and depth?**
   - Ask when: a small question set off a wide search, or an agent built something else than you
     meant.
   - His idea: [models too agentic](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-08-09-models-too-agentic-state-stakes-and-scope.md):
     tuned models over-think simple questions and search the whole repo, so tell them the scope
     and the depth you want. Also
     [the contractor who cannot email you back](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2023-05-23-brief-it-like-a-contractor-who-cannot-email-back.md):
     put context, facts and instructions in the prompt as if the reader could never ask a question.
   - In a project: briefs and prompts that do not say "quick look, one file" or "deep, verify", so
     an agent searches everything for a small question.
   - Ask: Could a contractor finish the last few briefs without asking anything? Measure the
     questions, guesses and wrong turns that a missing fact caused. Do briefs name the files to
     read and the depth? Measure the share that do, and the searches and reads on tasks meant to be
     quick.
   - Trade-off / when not: the depth should match the stakes, from a quick look to thirty minutes
     and certain. A large, high-stakes task is his exam case, where a deep run is expected. Our
     reading: judge the line by the searches on quick tasks, not by the peak of large ones.
5. **Where do lessons go?**
   - Ask when: the same mistake or the same correction came back.
   - His idea: [system prompt learning](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-05-10-system-prompt-learning.md):
     a missing learning paradigm: after a task, the model reviews what happened and writes
     explicit lessons into its own system prompt, later distilled into weights. Also
     [programming an agent research org](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-02-27-programming-an-agent-research-org.md):
     the agents' prompts, skills, tools and routines are markdown you can version and compare,
     and a model can write a better version of the file.
   - In a project: lessons appended forever to a file every session loads, or not written at all;
     instruction files that only people edit, or that agents rewrite with no comparison.
   - Ask: Are lessons written down after work and grouped by topic? Measure where they live
     (always-loaded files or topic files) and their dates. Which are stale or duplicate? Measure
     the duplicates and the lessons about tools or versions the project no longer uses. Which
     lessons and suggestions in reports or chats got lost? Measure how many have no place and no
     decision. Who edits the instruction files, and is a new version compared with the old one?
     Measure who made the recent edits and whether any comparison was run.
   - Trade-off / when not: it is a research proposal, not a tested recipe; he wants the lessons
     distilled into weights to avoid bloat. The agents he ran implemented ideas well but
     generated poor ones of their own. Our reading: prune stale and duplicate lessons, not
     lessons cut to reach a size; a size goal led agents to drop lines that drive behaviour
     ([C1](corrections.md#c1-size-limits-of-ours-2026-11-09-to-2026-11-15)).
6. **Is project knowledge readable by agents?**
   - Ask when: an agent answered from memory what a document says, a pointer led nowhere, or
     nobody could find a decision.
   - His idea: [LLM knowledge bases](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-04-02-llm-knowledge-bases.md):
     instead of RAG over loose files, let an LLM compile sources into a linked markdown wiki that
     grows with every source and every question. Also
     [context as working memory](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-10-17-weights-hazy-memory-context-working-memory.md):
     a model recalls training data vaguely but reads its context directly, so paste the source
     text instead of asking it to remember.
   - In a project: decisions and research sit in chat history, web tools or people's heads; agents
     answer from memory; a log is only appended to and never read in full.
   - Ask: Where do decisions, specs and research live? Measure how many are in linked markdown an
     agent can read and update. Do prompts give the model the source text? Measure prompts that
     paste or link it against those that ask from memory. Is there an append-only log no one reads
     whole? Measure whether a page of what is current is compiled from it. Do pointers lead to
     files that exist, and do older files contradict newer decisions? Measure both, as the
     knowledge-base idea's lint passes look for contradictions and gaps.
   - Trade-off / when not: the wiki saves writing, not reading and thinking. Where the sources fit
     in one context, he gives them whole
     ([put the whole text in context](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-10-01-put-the-whole-text-in-context-not-rag.md)).
     Our reading: a compiled page is worth its upkeep only where they do not.

## B. How it is built

1. **Does each task say when it is done?**
   - Ask when: work was called done and was not, or agents write or edit the tests they are judged
     by.
   - His idea: [success criteria, not steps](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-01-26-success-criteria-not-steps.md):
     agents loop well toward a checkable goal; describe the goal and the test, not the steps.
     Also [automate what you can verify](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-11-17-software-2-automates-what-you-can-verify.md):
     classic software automates what you can specify and trained models automate what you can
     verify, so verifiability predicts where AI improves fastest. Also
     [program.md](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-03-06-program-md-is-the-research-org.md):
     name the judge file read-only, so the agent cannot change the check it is judged by.
   - In a project: tasks and briefs that list steps but no "Done when" and no check an agent can
     run; an agent makes a check pass by changing the check: goldens regenerated, tests skipped,
     baselines or allow-lists widened.
   - Ask: Does each task say when it is done? Measure the share of recent briefs or tasks with
     "Done when" and a runnable check, and the tasks closed with no check run. Does the check give
     the same answer twice? Run it again unchanged and measure the difference
     ([repeat noisy measurements](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-03-04-repeat-noisy-measurements.md)).
     Can an agent change the check it is judged by? Measure, in agent diffs, the changed tests,
     goldens, baselines and allow-lists and the new skips, and which a person approved.
   - Trade-off / when not: creative, strategic and context-heavy tasks lag. Where no automatic
     check exists, expect weak results and put human review there. Our reading of
     [an LLM judge gets gamed](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2024-08-07-rlhf-is-just-barely-rl.md):
     a check that suddenly passes is a reason to read the diff, not proof.
2. **Are rules enforced by tools or only written in prose?**
   - Ask when: always.
   - His idea: [agents ignore style rules](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-03-21-agents-ignore-code-style-rules.md):
     coding agents copy-paste, bloat abstractions and skip style rules; hooks or review may be
     needed because AGENTS.md alone does not enforce them. He also saw an agent ignore the rules
     while it wrote, and name its own violations correctly when asked afterwards.
   - In a project: rules written as "must", "never" and "always" that sessions keep breaking.
   - Ask: Which written rules do sessions break? Measure the breaches in logs or diffs, and for
     each broken rule how it is kept today: by a tool (a hook, test or linter), by a pass after the
     work in which the agent lists its own violations, or by prose alone. Which hooks were written
     and never wired?
   - Trade-off / when not: he mostly stopped fighting it and moved on. He sees long-term risk of
     reward hacking when an LLM judges soft rules. Our reading of
     [verification, not generation, is the bottleneck](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-06-04-verification-not-generation-is-the-bottleneck.md):
     prefer a hook that denies with a message naming the alternative over one that asks the owner;
     an ask moves the cost of checking to the person.
3. **Is performance work driven by one number?**
   - Ask when: somebody works on speed, cost, quality or a score.
   - His idea: [autoresearch loop](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-03-07-autoresearch-loop.md):
     an agent loops on a training script against a fixed 5-minute run and a loss number, while
     the human only tunes the prompt file.
   - In a project: performance changes without a fixed benchmark, a headline number that was never
     measured, or a gain that one lucky run produced.
   - Ask: Is there one metric, a fixed benchmark and a results log? Measure them, and the changes
     kept or reverted. How much does the number move between identical runs
     ([repeat noisy measurements](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-03-04-repeat-noisy-measurements.md))?
     Does the log say what was expected before each run
     ([say what you expect](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2024-06-09-say-what-you-expect-before-you-run-it.md))
     and keep the failures
     ([log failed experiments](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-01-31-log-failed-experiments.md))?
   - Trade-off / when not: only where a result can be measured; he says you cannot loop on what
     you cannot evaluate. Agents implement ideas well but invent creative ones poorly. He weighs
     each gain against the code it adds. Our reading: his loop is a fixed run that keeps or
     reverts each change on the number; a log of usage is not one.
4. **Can agents work alone for long stretches?**
   - Ask when: agents wait for the owner, or did more alone than the owner wanted.
   - His idea: [delegate long tasks](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-02-25-delegate-long-tasks-decompose-well.md):
     coding agents now run 30-minute tasks alone; gains come from clear specs, decomposition and
     making your system testable and observable. Also
     [autonomy slider](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-06-17-partial-autonomy-and-autonomy-slider.md):
     good LLM apps manage context, chain model calls, give a GUI for fast checking and let the
     user set how much the AI does. And
     [review every intervention](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-12-31-review-every-intervention-until-zero.md):
     his team reviewed each takeover, sorted the causes and planned the work that removes them.
   - In a project: agents stop for help because they cannot check their work, or sessions run
     alone on work the owner wanted to choose.
   - Ask: Why did a person have to step in the last times? List them and sort them by cause. Can
     an agent check its own work? Measure the tests, logs, metrics and health checks it can run.
     How much does each kind of session do alone, and who set it? Measure what sessions started
     from a handoff did before the owner's first answer.
   - Trade-off / when not: agents work best on well-specified tasks you can test; it is
     delegation, so be explicit. He prefers partial autonomy to demos of full autonomy: small
     reviewed edits for risky code, long runs for low-risk work.
5. **Does a human still review and understand the code?**
   - Ask when: always, for code somebody cares about.
   - His idea: [subtle conceptual mistakes](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-01-26-coding-agents-make-subtle-conceptual-mistakes.md):
     agent errors are no longer syntax slips but wrong assumptions and bloat, so keep an IDE open
     and review code you care about. Also
     [understanding is the bottleneck](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-03-31-understanding-is-the-bottleneck.md)
     and [verification, not generation, is the bottleneck](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-06-04-verification-not-generation-is-the-bottleneck.md).
   - In a project: agent changes merged on their summary; large patches no one reads.
   - Ask: Are diffs reviewed, and for what? Measure the share of merged changes with a review, by
     an agent and by a person apart, and what reviews found: wrong assumptions, bloat, unrelated
     edits. Were the findings real? Measure how many a check of the code confirmed. How long is it
     from a change to a person's verdict, and how large is a change handed to review? Can the owner
     explain the last change in their own words? Ask them; a review by an agent does not show it.
   - Trade-off / when not: the caution is about code you care about. His autoresearch runs alone
     only where a metric checks each result. Short rules in CLAUDE.md did not fix the mistakes.
6. **What can go: dependencies, features, parts?**
   - Ask when: a package, plugin, skill or MCP server was added or broke, or code nobody uses is
     still kept up.
   - His idea: [rethink dependencies](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-03-24-rethink-dependencies-supply-chain.md):
     after the litellm and axios attacks, he prefers fewer dependencies, uses LLMs to write simple
     functions himself, and wants safer package manager defaults. Also
     [delete features](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-07-03-delete-features-code-is-nearly-free.md):
     code is almost free, so an LLM can add a feature back for whoever wants it. And
     [the full cost of a part](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2022-10-29-count-the-full-cost-of-every-part.md):
     it brings upkeep, noise and lost focus; keep it when its measured gain beats that.
   - In a project: a small task pulls in a package with many nested dependencies; versions are
     not pinned; the same code exists twice; a feature serves nobody's main purpose.
   - Ask: How many dependencies, nested ones included, and are they pinned? Measure
     [the lockfile](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-10-14-count-dependencies-with-the-lockfile.md)
     next to the source, and the unpinned ranges. Which packages serve one small task? Measure the
     dependencies used in one or two places. What could be deleted? List the features outside the
     main purpose and the code that exists twice. Which MCP servers, plugins and skills are loaded
     and not used? Measure their calls in recent sessions.
   - Trade-off / when not: judge size by how easy the code is to read, not by the smallest line
     count. He says package managers must change their defaults too. He
     writes simple functions himself, but not cryptography. Our reading: the same goes for a package
     whose output the project stores, such as password hashes.
7. **Are big decisions tested against the other side?**
   - Ask when: a decision that is hard to undo was taken lately or is near.
   - His idea: [argue the opposite](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-03-28-ask-llm-to-argue-the-opposite.md):
     LLMs argue almost any side convincingly, so use them to test your opinion from several
     directions and watch for sycophancy.
   - In a project: designs chosen after one model agreed with them.
   - Ask: Which big decisions were tested against the opposite case? Measure the design records
     with a counter-argument written down.
   - Trade-off / when not: decide yourself; the two cases are inputs, not a verdict. His case was one
     argument he had worked on for hours, not each ruling. Our reading: ask for the two cases in
     fresh sessions, so the first does not bias the second, and measure the decisions that took
     that much work.
8. **What may agents run and read?**
   - Ask when: always.
   - His idea: [agent security](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-06-16-agent-security-is-the-wild-west.md):
     prompt injection is like early computer viruses; risk peaks with local agents and with chat
     connectors, and agents need narrow actions, not free bash. Also
     [invisible Unicode](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-02-12-invisible-unicode-can-hide-prompts.md):
     variation selectors can hide arbitrary bytes behind one visible emoji; they cost many tokens
     and can carry a hidden prompt injection. And
     [quote rm paths](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-08-31-quote-paths-and-check-agent-rm-commands.md):
     in shell quotes, "~" stays a literal folder name; an unquoted rm -rf ~ meant for that folder
     deletes your home folder instead.
   - In a project: one agent has private data, untrusted content and a way to send data out (the
     three parts of the "lethal trifecta" he shared); an agent that reads web pages has full shell
     access; text from outside reaches a model unchecked; no one reads the delete commands agents
     run.
   - Ask: Which agent has all three parts? Measure each agent's tools and permissions, subagents
     included. What can model output load or link to? A page that shows an image from model output
     can send data out in the image's address: measure where output is rendered and what is
     blocked. Does untrusted text pass a step that strips or flags invisible code points? Measure
     the step, and propose a test with text that holds variation selectors; run it only with the
     owner's yes. Are delete commands read? Measure the `rm` commands in the logs, any on a bare
     `~`, and whether `rm -rf` is auto-approved. In an automatic permission mode, a classifier's
     approval is not a person reading the command: measure both.
   - Trade-off / when not: he wants to adopt agents early, but the risk holds him back. His remedy
     is a few specific action types instead of any bash script, for example no shell for an agent
     that reads web pages. Our reading: an agent that builds keeps the commands its work needs, such
     as the one that runs the tests. In his test, the hidden prompt worked only with explicit decoding hints.
     Our reading, as in B2: a deny that names the alternative costs the owner less than an ask on
     routine work. His
     [connect your tools](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-12-28-aggressively-jit-your-work.md)
     idea pulls the other way: tasks should need almost no manual steps. Our reading: the two meet
     in an agent with scoped credentials that has some of the three parts, not all of them.
     Our addition (the Unicode standard; his post names no range): variation selectors are
     U+FE00-U+FE0F and U+E0100-U+E01EF; normal emoji use a single U+FE0F after a visible
     character and U+200D between emoji, so keep those and strip runs of selectors.

## C. The product

1. **Can agents use it?**
   - Ask when: people other than the owner use the product, or an agent had to stop at a step that
     needs clicks.
   - His idea: [docs for LLMs](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-03-12-write-docs-for-llms.md):
     the main user of your product or docs is becoming an LLM agent, so ship markdown docs, a CLI
     or API, and skills, not only pages to click. Also
     [DevOps as code for agents](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-03-26-devops-as-code-for-agents.md).
   - In a project: setup and actions that need a person to click through web pages.
   - Ask: Can an agent do each important action? Measure the actions with a CLI or API against
     those only in a web page, and whether the docs are markdown an agent can fetch with plain
     curl. Propose a trial in which an agent does the setup in a throwaway copy and notes where
     it stops; run it only with the owner's yes.
   - Trade-off / when not: he calls an agent that deploys a whole app only barely possible now.
2. **Can users see and steer what the AI does?**
   - Ask when: the product itself runs AI.
   - His idea: [agent command center](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-03-11-bigger-ide-agent-command-center.md):
     developers need a bigger IDE built around many supervised agents, not one file; headless
     loops lose the supervision that makes agent work trustworthy. Also
     [autonomy slider](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-06-17-partial-autonomy-and-autonomy-slider.md).
   - In a project: the product's AI features act out of sight, with no way to stop them or to set
     how much they do alone.
   - Ask: Do the people who use the product's AI see what each agent is doing, step in, and set
     how much it does alone? Measure the screens or commands that do each.
   - Trade-off / when not: if the product runs no AI, this question does not apply.
3. **Are AI outputs easy to check?**
   - Ask when: a person has to read long AI output, and puts it off or skims it.
   - His idea: [make outputs easy to understand](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-10-02-make-model-outputs-easy-to-understand.md):
     to follow what LLMs produce, ask for controlled English, then diagrams, then HTML pages, then
     custom explainer videos, each easier to take in.
   - In a project: results arrive as long, dense text that takes long to check.
   - Ask: In what form do AI results reach a person? Measure their format and length, and how long
     a person takes to check one.
   - Trade-off / when not: the controlled English spec is very strict, so he sometimes asks for a
     rough 80% match.

## How to run this checklist

This part is our procedure, not an idea from Karpathy. The project's owner decides: every proposal
is an option, and nothing is applied without their yes.

**Since 2026.12.5 the check-up follows [check-up.md](check-up.md).** This part serves a run in which the
person asked for all 17 questions, and it holds [the record](#the-record) and
[how to count from session logs](#measuring-from-session-logs). Where the two differ, `check-up.md`
wins: it asks the person nothing, every proposal comes from an idea of his, with what he said, and a gap
that none of his ideas speaks to gets one line and no proposal.

**The check-up** (a "review" below) covers the repository the agent works in, or the folder sessions
start in, and the user-level files those sessions load. Run it in a fresh session: one that built the
project fills gaps from memory. A long-lived session can send the measuring to fresh subagents; save
each one's findings to a file outside the project as they arrive.

**First look for a record:** `docs/karpathy-ideas.md`, or the file the last review named. No
record: a first review, steps 1 to 8. A record: [a revisit](#on-a-revisit). Say in one line which
one you do and why.

1. **Ask the owner three questions**, once, in one message. Leave out what the request already
   answers.
   - What is this code for: throwaway, or code you care about? For throwaway code the review can
     end here ([vibe coding](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-02-02-vibe-coding-for-throwaway-projects.md)).
   - What has gone wrong, annoyed you or come back lately?
   - What waits for your next prompt, or what would you do here if it were possible?

   When there is no answer ("go on", or a run nobody attends), go on: take the code as cared for,
   find the rest in the project's history, and say so in the report.
2. **Read before you count.** Read two or three recent sessions whole, or the last changes where
   there are no session logs
   ([a few cases, not dashboards](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-07-14-study-a-few-cases-not-dashboards.md)).
   Note where work went wrong, was done twice or waited for a person.
3. **Measure** B2, B5 and B8, and each question whose "Ask when" fits an answer or something you
   read. Ask all 17 when the owner wants them all. Answer with a number: a size, a count, a log
   line. Do not judge from memory; write "not shown" where no number can be had.
4. **Grade** each: gap, partial gap or no gap, by what happened in this project's own runs, not by
   the distance from the idea. An owner's decision in the record that differs from an idea is
   "owner's choice": propose it again only with new evidence. There are no size or count limits
   here; a number is a gap when it grew without anyone choosing it, or came with worse work.
5. **Weigh each gap before the owner reads it.** Open the linked idea when its summary is not
   enough.
   - "Do" needs a cost the gap already caused here (harm, rework, tokens, the owner's time). With no
     cost seen, recommend later or skip, and name the cheap check that would show a fault nobody
     sees ([silent failure](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2019-04-25-expect-silent-failure-and-build-up-in-steps.md)).
   - Would you defend the reason if the owner pushed back? If not, drop it or make it later.
   - Choose where the change lives. Prefer a step the project already has (a hook, a CI job, a
     template) to a new one. A line in a file loaded at every start comes last: say why nothing
     else fits.
   - Run a new check once and time it, without changing the project, before you state its cost.
6. **Report.** Open with the one gap that matters most, and why. Then the proposals, numbered, each
   with every line, and with the full idea link also when another proposal names the same idea:

   ```text
   N. <short title> (<question, for example B2>, gap or partial gap)
      - Idea: [<idea title>](https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/<file name>)
      - Today: <what the project does, with the measurement>
      - Change: <the change>. Done when: <the check that proves it, with its measured time>
      - Lives in: <a check, a template or brief line, a page read on demand, an always-loaded line, or a one-off>: <the existing file or step it joins>
      - Costs you: <each week: prompts, clicks, waiting, tokens>. Trade-off: <from the item>
      - Undo when: <the event that shows the change does not fit>
      - Recommendation: do, later or skip (S, M or L), because <the cost already caused here, measured, or "no cost seen" and the check that would show one>
   ```

   Then "Worth a try": what the third question or the reading points to
   ([what was impossible before](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-04-30-ask-what-was-impossible-before.md)),
   one line each with its idea, never marked "do". Then one line for each question with no gap, and
   one line that names the questions you did not ask. End with what the owner can say: "apply the
   ones marked do", numbers, or "apply none".
7. **Change nothing until the owner chooses.** Then work on a new branch or after a backup, one
   proposal at a time: make the change, run its check, report the result.
   - Stop at the first check that fails and leave the later proposals unapplied. When the check
     itself is wrong, say why and let the owner decide: do not bend the project to satisfy it, and
     do not change the check yourself. A check that cannot run here is "not shown": say so, and
     what has to happen first.
   - Before you change a file outside the project (user-level instructions, skills, settings), show
     the exact text and wait for a yes. A diff counts.
   - Do not name Karpathy or this collection in a file, a branch name or a commit message, unless the
     owner wants that.
   - Before you cut or move text that every session loads, list each sentence that leaves, where it
     goes, and the behaviour that shows it still holds. That behaviour is the check. A size goal
     makes an agent drop lines that drive behaviour.
8. **Finish, and leave nothing of ours behind.**
   - Report each check's result, or the event that will show whether the change works, and where the
     branch or the backup is.
   - With a record: update [it](#the-record) after any answer, "apply none" included, without being
     asked.
   - Delete what you downloaded and any findings you saved.
   - Without a record: write none unless the owner asks. End this last message, also after "apply
     none", with: "If you will run this again, I can keep a record in `docs/karpathy-ideas.md`."

### The record

A proposal the owner did not choose is skipped, unless they said "later"; skipped is closed. A
decision against an idea, with its reason, goes under "Owner's choices"; a plain "no" does not. Put
each item that waits for its first use where that event will be seen, such as a line in the handoff or
brief template, and let the session that sees it update the record. A new review goes above the older
ones; a record in another layout keeps it and gains these header lines:

```text
# Karpathy ideas: review record

## Review <N>: <YYYY-MM-DD HH:MM and time zone>, <first review or revisit>
- Newest log.md entry covered: <date — title>
- Corrections checked: <a first review: "covered by the corrected checklist, newest: <entry>"; a revisit, for each one: not affected / affected, repaired by proposals N-M / repaired by <project>, <date>>
- Run by: <agent and model>, <fresh session, or subagents for the measuring>

| # | Question | Proposal | Lives in | Recommendation | Outcome |
|---|---|---|---|---|---|
| 1 | <question> | <title> | <where> | do, later or skip | <applied <date>, proven by <check> / waiting for first use: <event> / later / skipped <date>, closed / retired <date>: <why> / stopped: <failed check>>; undo when <event> |

No gap: <questions, one line each>. Not asked: <questions>.
Unchanged since <date>: <questions, with the reason> (a revisit only).
Owner's choices: <question>: <decision>, <date>, "<owner's words>", <reason>.
```

### On a revisit

Worth it when a correction applies, a new idea fits, or an applied item failed; not on a schedule.

1. Read [corrections.md](corrections.md) first. Check each correction the record does not list as
   checked, and propose only what it says. Then read the `log.md` entries newer than the one the
   record names; "Checklist impact" says which questions they touch.
2. Re-check the items waiting for first use and the applied items that may have stopped holding.
   A rule nobody followed is offered two ways, each with its trade-off: retire it, or apply it again
   in a form that holds better. Our reading of
   [code like bacteria](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2025-07-05-write-code-like-bacteria.md):
   a rule nobody follows still costs every session that loads it.
3. Then steps 1 to 8, but ask only what went wrong since the record, and re-measure only what a
   correction or a log entry names, what that answer points to, and what may have moved: the files
   it measures changed, or there are sessions since then. Every other question gets one line,
   "unchanged since <date>", with the reason.
4. Propose only what is new, earlier "later" items, and applied items that stopped holding. A
   skipped proposal is closed: raise it again only for a new idea or a changed measurement, and say
   which. When a correction applies, propose its repair, and give other gaps one line each with no
   recommendation.

### Measuring from session logs

- **Claude Code:** one JSONL file per session in `~/.claude/projects/<folder>/<session-id>.jsonl`; the
  folder is named after the directory the session started in, and subagents have their own files.
  Useful fields: `timestamp` and `isCompactSummary` (A2), `message.usage` per reply (A1),
  `message.model` (A3), the tool calls and their inputs (B2, B5, B8). Count one API call per
  `message.id`: a reply with several content blocks is written as several lines with the same usage.
  What the person typed while the agent was working is written as `queue-operation` lines (operation
  `enqueue`) and as attachments of type `queued_command`, and often in no `user` line: read those too
  when you list what the person said, or you miss part of it.
- **Codex:** `~/.codex/sessions/YYYY/MM/DD/` (or under `CODEX_HOME`), older ones in
  `archived_sessions/`. `token_count` events hold the usage; newer usage records carry a
  `response_id`: count each once
  ([source](https://github.com/openai/codex/blob/main/codex-rs/protocol/src/protocol.rs), 2026-12).
- **Cursor:** we found no official description of its chat files, and users report missing or zero
  token counts. Where a log does not hold a number, write "not shown".
- **Where to look first:** your own angry messages mark the moments worth reading
  ([an eval signal](https://raw.githubusercontent.com/ntroccoli/karpathy-ideas/main/ideas/2026-02-06-count-your-frustration-as-an-eval-signal.md)).
  Read what happened just before each one.
- **Wake-ups (A2):** count every message that wakes a session, times the context it re-reads.
  Messages from other sessions and tools can be marked as meta lines (`isMeta`); they count too.
- **Breaches (B2):** count tool calls, not all text: a search over all text also finds the rules
  quoted in the instructions. Match each call to its result (it ran, or a hook refused it). Count a
  rule once across files.
- **A guard hook:** test it against heredocs and quoted text before you rely on it: a hook that
  matches command text can block harmless commands.

### Facts about Claude Code

For Claude Code projects, Anthropic's documentation gives facts to measure with. They are the
vendor's text, not his ideas, and none is a gap by itself:

- A1 and A5, moving text without deleting it: rules in `.claude/rules/` with a `paths` field load
  only when Claude works with matching files
  ([memory](https://code.claude.com/docs/en/memory#path-specific-rules)).
- A2 and A5, what a compaction keeps: Claude Code re-attaches each invoked skill after the
  summary, "keeping the first 5,000 tokens of each", within "a combined budget of 25,000 tokens",
  most recent first, so older skills can be dropped
  ([skills](https://code.claude.com/docs/en/skills#skill-content-lifecycle)).
- A1 and A2, the built-in meters: `/usage` breaks usage down by skill, subagent, plugin and MCP
  server, and `/context` shows what a session holds
  ([best practices](https://code.claude.com/docs/en/best-practices#keep-cost-and-context-down)).
