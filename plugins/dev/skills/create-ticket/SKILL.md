---
name: create-ticket
description: "Turn a plan, spec, or the current conversation into tickets a fresh lower-tier model
  could execute without guessing - sliced vertically, graded against the project's ticket
  checklist, with every gap surfaced as an open question instead of plausible filler. Use when
  work needs to become executable tickets, with or without publishing to a tracker."
argument-hint: "[spec path | issue ref | omit for this conversation] [+ tracker to publish to]"
---

# Create Ticket

Turn work-in-discussion into tickets someone else can pick up cold. The output is judged by one
test: **could a fresh, lower-tier model execute this ticket without guessing?** Everything here
serves that - vertical slices so a ticket is completable, a per-project checklist so "enough
information" has a definition, and a grounding pass so no gap gets papered over with confident
prose.

Publishing is a thin pass-through. Name a tracker in the invocation and approved tickets go there
after you sign off; name nothing and they stay as files. The skill's job is what the ticket says,
not where it lands.

## When Not to Use

- The work is already scoped and just needs an interview to pin down constraints and autonomy
  grants before execution: use `context:frontload`. That produces a task brief for this session;
  this produces tickets for someone else's.
- A plan file is too big to keep in context and needs cutting into phase files: use
  `context:split-plan`. That reorganizes a document; this converts work into units.
- Changes are made and need landing: use `dev:commit`.

## Behavior Constraints

<grounding_rules>

Resolve the ticket checklist first, most specific wins **entirely** - whole-file replace, never a
merge:

1. `./.agents/ticket-checklist.md` - project
2. `~/.agents/ticket-checklist.md` - personal
3. `references/ticket-checklist.md`, alongside this file - bundled default

Read exactly one. When an override exists the bundled default is not consulted, so its sections and
frontmatter are the complete set - do not re-add a default section the override dropped, and do not
carry over a field it replaced or omitted. Its frontmatter carries `location`, `title`, and
`labels`; its body carries the required sections and their rules. State which file won in the
output.

Every line of every ticket traces to one of five sources: this conversation, the referenced spec or
issue, the codebase, the resolved checklist, or the tracker itself - existing issues, their fields,
and what they show in aggregate. Nothing else is admissible. Domain vocabulary comes
from the codebase's own glossary and the ADRs governing the area being touched, not from generic
naming. When the checklist's `title` pattern contains slots (`[<workstream>]`, `<area>`), resolve them
from the repository - directory name, README title, prefixes on existing tickets - and show the
resolved form in the quiz so a wrong guess costs one correction.

If a required section cannot be filled from an admissible source, it does not get filled. It
becomes an open question. Plausible-sounding filler is the specific failure this skill exists to
prevent: an unverifiable acceptance criterion is worse than a blank one, because it reads as
finished.

</grounding_rules>

<reasoning_rules>

- **Slice vertically.** Each ticket cuts a narrow but complete path through every layer it touches
  - schema, API, UI, tests - so finishing it produces something demoable or verifiable on its own.
  A slice of one layer is not a ticket.
- **Size to one context window.** A ticket a fresh session cannot finish in one sitting is two
  tickets.
- **Prefactor first.** "Make the change easy, then make the easy change." Preparatory refactors are
  their own tickets, and they block the tickets that depend on them.
- **Blocking edges are gates, not neighbors, and they gate landing rather than starting.** A ticket
  is blocked by work it cannot land without - work that would leave the main branch broken if this
  merged first. Work that can be drafted in parallel is still blocked when it must merge second,
  and saying so is what lets a batch run wide instead of single-file. Related-but-parallel work
  that gates nothing is not a blocker; inventing those edges serializes a plan needlessly.
- **Wide refactors are the exception to vertical slicing.** When one mechanical change - rename a
  column, retype a shared symbol - breaks thousands of call sites at once, no vertical slice can
  land green. Sequence it expand-contract instead: one ticket adds the new form beside the old, a
  batch of tickets migrates call sites in blast-radius-sized groups (per package, per directory)
  each blocked by the expand, and a final ticket deletes the old form once no caller remains,
  blocked by every migrate batch. If the batches still can't stay green alone, keep the sequence
  but have them share an integration branch, and promise green only at a final
  integrate-and-verify ticket.
- **No file paths or code snippets.** They go stale before the ticket is picked up. The one
  exception: a snippet that encodes a decision more precisely than prose can - a state machine, a
  schema, a type shape - trimmed to the decision-rich part and marked as coming from a prototype.

</reasoning_rules>

<verification_loop>

Before presenting anything, re-read each ticket as the reader it is written for: a capable but
weaker model, in a fresh session, with access to the repository and this ticket and nothing else.
No memory of this conversation.

Walk its sections and ask at each one: *what would I have to invent here?* Every answer is a
defect. Resolve each by pulling the missing fact from an admissible source, or by promoting it to
an open question. Grade the acceptance criteria hardest - read each one and name the command,
observation, or artifact that settles it. A criterion with no settling move fails.

Then check the checklist's rules that are not attached to any one section - a term that must never
appear undefined, an exact string that must be reproduced verbatim, a field that must not be set.
Walking headings alone misses these, and a conditional section that was correctly omitted can still
leave its rule in force.

Run this pass again after any revision. It is cheap and it is the whole product.

</verification_loop>

<action_safety>

- Writing ticket files is expected and needs no confirmation. Overwriting an existing ticket
  directory does - show what is there and ask.
- The default location is under `docs/` because in a project with no tracker these files *are* the
  tracker, and a tracker nobody browses is worthless. If the repository governs its `docs/`
  subfolders by a folder-contract or typed-record convention that the resolved location would
  violate, say so once in the summary rather than inventing a contract file or silently relocating.
  Adopting the convention, or setting `location` to avoid it, is that repository's decision.
- **Publishing is irreversible and gated on explicit approval of the content**, never on approval
  of the breakdown alone. Publish only to a tracker the user named, in dependency order so blocking
  edges resolve to real identifiers.
- Once published, the tracker is authoritative for this work and the local files are a draft record
  of how it was cut. Say so in the summary. Do not maintain the two in parallel, and do not treat a
  later local edit as a change to the ticket.
- Do not close, reopen, or modify a parent or referenced issue. Create tickets and their links,
  nothing else.
- Never send credentials, tokens, or captured request bodies to a tracker.

</action_safety>

<empty_result_recovery>

If the source material yields nothing sliceable - a single atomic change, or a discussion that
never reached a decision - say which it is and stop. One atomic change gets one ticket, and say
that plainly rather than manufacturing a breakdown. An undecided discussion gets the list of what
must be decided first, and no tickets at all.

</empty_result_recovery>

<output_contract>

Delivery follows the resolved checklist's `location`, and an explicit path or tracker in the
invocation beats it:

- **`location` is a path** - write one file per ticket to
  `<location>/<batch-slug>/NN-<ticket-slug>.md`, numbered from `01` in dependency order, blockers
  first. One ticket per file, never a combined file. `<repository-root>` resolves to the repository
  root, not the working directory.
- **`location` names a tracker** - the tracker is home. Publish there and write no files. If the
  invocation did not authorize publishing, present the batch in the conversation and offer a draft
  copy; do not write one unasked, because the checklist has said the repository is not where these
  live.
- **No `location`** - use `docs/tickets/<batch-slug>/NN-<ticket-slug>.md`. Resolution is whole-file
  replace, so an override that omits the field falls through to this default, not to the bundled
  checklist's.

Each ticket's body follows the resolved checklist's sections in its order, under a title matching
its `title` pattern. A checklist may mark a section **conditional** - include it only when the
ticket's shape calls for it and omit the heading entirely otherwise, because an empty heading reads
as an oversight rather than as "not applicable". Unmarked sections are always present.

Resolve slots (`<workstream>`, `<area>`) wherever they appear - `title` and `labels` both - and
honor the rendering the checklist specifies for each field; the same slot is often bracketed in a
title and slugified in a label. Apply the resolved `labels` to every ticket. An unresolved slot is
an open question, never a guess.

In the conversation, after writing, emit only:

1. One line naming the resolved checklist file and the batch directory.
2. A table: number, title, blocked by, one-line outcome.
3. Open questions across the whole batch, numbered, each naming who decides.
4. If a tracker was named, one line stating what was published where, with identifiers.

No preamble, no restatement of the tickets already in the table.

</output_contract>

<completeness_contract>

Done when every ticket passes the lower-tier-model pass, the files are written, and the batch's
open questions are stated rather than resolved by guess. Unanswered open questions do not block
completion - they ship visible in the ticket that owns them, flagged as needing a decision. That is
the honest-negative case: a batch whose tickets are mostly open questions is reported as such,
because the work is not ready to be ticketed and saying so is the useful answer.

Publishing is complete only when every approved ticket exists on the tracker with its blocking
edges pointing at real identifiers. A partial publish is reported ticket by ticket, naming what
landed and what did not.

</completeness_contract>

## The quiz

One batched round before writing anything, covering the breakdown and the gaps together. Present
the numbered tickets with title, blocked by, and what each delivers, then ask in the same message:

- Is the granularity right - too coarse, too fine?
- Are the blocking edges real gates, or did any get invented?
- Every open question the grounding pass surfaced, each answerable in a line.

Iterate until approved. "Just write them" ends the round - remaining questions ship as open
questions in their tickets rather than being guessed.

## Publishing

Only when the invocation names a tracker ("publish to Jira", "use the Atlassian MCP", "use `gh`").
Use whatever tooling that tracker exposes in this session; if none is connected, write the files
and say so rather than improvising a transport.

Publish in dependency order, mapping each local number to the identifier the tracker returns, so
later tickets reference real keys. Prefer the tracker's native blocking or sub-issue relationship;
fall back to a "Blocked by" line naming the real identifiers when it has none. Apply whatever
labels the resolved checklist specifies.

## Workflow

1. Resolve the checklist through the three layers; read exactly one.
2. Gather the source: the conversation, or a spec path, issue number, or URL passed as an argument
   - fetch it and read its full body and comments.
3. Explore the codebase for current state, domain vocabulary, governing ADRs, and prefactoring
   opportunities.
4. Draft vertical slices with their blocking edges, applying the expand-contract exception where a
   change's blast radius demands it.
5. Grounding pass: mark each line's source, and promote anything unsourced to an open question.
6. Quiz the user once, batching granularity, edges, and open questions.
7. Run the lower-tier-model pass on every ticket; fix or promote each defect, then run it again.
8. Write the numbered files.
9. Publish only if a tracker was named, in dependency order.
