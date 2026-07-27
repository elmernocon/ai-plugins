---
location: <repository-root>/docs/tickets
title: <imperative verb phrase>
labels: []
---

# Ticket checklist

The default completeness contract for a ticket: what it must answer before anyone can execute it
without guessing. Tracker-agnostic on purpose - it says nothing about where a ticket is filed,
only what it has to contain.

## Overriding this file

Resolution order, most specific wins **entirely**: `./.agents/ticket-checklist.md`, then
`~/.agents/ticket-checklist.md`, then this file.

Whole-file replace, not a merge - the winning file is the complete standard and restates every
section it wants, including unchanged ones. An override may add sections, drop them, and set its
own frontmatter. Keep the `Answers` / `Fails when` shape; the second line is what makes a section
checkable rather than decorative.

Two things an override can do that this default does not use:

- **Mark a section conditional** - `*(conditional - <when it applies>)*` in the heading. It is
  written only when the ticket's shape calls for it and omitted entirely otherwise. Use it for
  anything that would ship empty on most tickets.
- **State a rule outside any section** - a term that must never appear undefined, an exact string
  reproduced verbatim, a field left unset. These hold whether or not a related section exists, so
  they survive a conditional section being correctly omitted.

## Frontmatter

| Field | Meaning |
|-------|---------|
| `location` | Where tickets live. Either a path or a tracker - see below. |
| `title` | The summary pattern. Slots like `<workstream>` are resolved per-repository. **Fails when** it names a component instead of an outcome ("Auth module"), or carries a plan code meaningless outside the session that coined it ("Phase 2b", "M0.3"). |
| `labels` | Applied to every ticket in the batch. Empty list for none. |

`location` takes one of two kinds of value, and which kind decides whether files exist at all:

- **A path** - `<repository-root>/docs/tickets`. Tickets are files, one per ticket at
  `<location>/<batch-slug>/NN-<ticket-slug>.md`, numbered from `01` in dependency order. Write
  `<repository-root>` literally; a bare relative path is ambiguous from a subdirectory.
- **A tracker** - `Jira`, `GitHub issues`. The tracker is home, publishing is the delivery, and no
  files are written. Without publishing authorization the batch stays in the conversation and a
  draft copy is offered, never written unasked.

The default is under `docs/` because in a project with no tracker these files *are* the tracker,
and a tracker nobody browses is worthless. Override it when the repository governs `docs/` by a
convention a bare `docs/tickets/` would violate.

## Required sections

### Outcome

**Answers:** what is observably true when this is done, in plain language.

**Fails when:** it restates the title, or describes activity ("investigate caching") rather than a
result. If nobody can look at the finished system and say yes or no, it isn't an outcome.

### Context

**Answers:** why this work exists, and what it follows from.

**Fails when:** it assumes the reader sat in the conversation that produced the ticket.

### Scope and out of scope

**Answers:** what this ticket covers, and the adjacent work a reasonable implementer would
otherwise pull in.

**Fails when:** scope lists implementation steps - it is the boundary of the change, not a plan for
making it; the implementer chooses the steps.

**Fails when:** the out-of-scope half is missing. Something is always nearby and tempting. If
genuinely nothing is, say so rather than omitting it.

### Acceptance criteria

**Answers:** the conditions that must hold for this to be done, each independently checkable.

**Fails when:** a criterion can't be checked by someone who didn't write it - "works correctly",
"performance is acceptable", "code is clean". Name the command, the observable behavior, or the
artifact.

### Blocked by

**Answers:** the tickets that must land before this one can land, or `None - nothing gates it`.

Landing, not starting. A ticket whose work can be drafted in parallel but which would break the
main branch if it merged first is blocked - a doc citing a record that does not exist yet, a
migration whose new form has not shipped. Say so when the work itself can proceed in parallel; that
is what lets a batch run wide instead of single-file.

**Fails when:** it lists tickets that merely relate to this one. A blocker is work this ticket
cannot land without, not work that happens to be nearby.

### Open questions

**Answers:** every unknown that survived drafting, each with who decides it.

**Fails when:** it's missing while an unknown is buried in prose as a plausible guess. This section
is the pressure valve for the whole checklist - an unknown belongs here or it belongs answered.
Never smoothed into confident-sounding filler somewhere else.

**Fails when:** it holds a question the drafter could have answered from an admissible source. That
is a gap in the draft wearing a question mark, and it is the easier failure to miss, because
unresolved questions look like diligence. Only genuine unknowns belong: a decision that needs the
operator, or one that cannot be made until the work is underway. The test is whether the answer
would change what the ticket *says* - if it would, answer it before shipping the draft.

Write `None` when there genuinely are none. An empty heading reads as an oversight, and `None` is
the expected result on a finished draft rather than an unusual one.

## Completion

Status names are the tracker's own, but one rule survives every tracker: **completion is matched on
the specific state, never on the tracker's done/closed grouping.** That grouping includes states
meaning abandoned - Jira's `Deferred` and `Declined` both report `statusCategory: done`, and a
GitHub issue closed as `not_planned` is as closed as a finished one. Read the grouping and dropped
work counts as shipped.

Done also requires verification by someone who did not do the work. A clean working tree, a local
commit, or a passing test run the author ran is not evidence.
