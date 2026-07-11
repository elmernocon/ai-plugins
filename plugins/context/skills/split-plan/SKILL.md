---
name: split-plan
description: "Split an oversized plan or spec markdown file into phase files plus a thin index,
  so each phase loads on its own without bloating context. Use when a plan file has grown large
  enough to crowd out working context."
allowed-tools: Read, Write, Glob, Bash
argument-hint: "<plan-file> [--dry-run]"
---

# Split Plan

Take an existing plan or spec markdown file that has grown large enough to crowd out working
context, and break it into phase files cut on coherent **phase boundaries** - not on size. The
original file is rewritten into a thin index that stays loaded; the heavy detail moves into
`<basename>-phaseN.md` files loaded one at a time.

This is a cure for plans that are already too big. The size is what tells you it is time to act;
it is not where you cut.

## Why phase boundaries, not size

A plan loaded whole competes with everything else for the model's attention. Past a certain
share of the window, more loaded text starts *lowering* answer quality - the degradation zone
people call the "dumb zone" or "context rot." That zone is a fuzzy fraction of the window, not a
fixed token count, and it shifts with the model and harness. So treat largeness as the trigger,
then split where the *work* naturally divides.

Cutting at a byte mark mid-section is the failure mode: it severs steps from their rationale and
forces every phase to be re-read together anyway, defeating the point. A good cut lands on a seam
the plan already implies.

## Behavior Constraints

<output_contract>

Produce one index and N phase files.

**The index** - the original file, rewritten in place, kept short enough to stay loaded the whole
session:
- **Overview** - one short paragraph: what the plan is for and the end state it drives toward
- **Phases** - an ordered list. Each entry: phase name, a one-line scope, a link to its
  `<basename>-phaseN.md` file, and a status (`not started` / `in progress` / `done`)
- **Current** - which phase is active right now

**Each phase file** (`<basename>-phaseN.md`, beside the original):
- **Phase N - <name>** as the title
- **Goal** - what completing this phase achieves
- **Carried forward** - the decisions, names, and state established by earlier phases that you
  need to act on this one. Enough that the file is loadable standalone without re-reading prior
  phases. Keep it to what is actually load-bearing, not a recap of everything.
- **Detail** - the actual plan content for this phase, moved (not summarized) from the original
- **Done when** - the exit criteria that mark this phase complete

</output_contract>

<completeness_contract>

The task is complete when the index and all phase files are written, every section of the
original plan has landed in exactly one phase (nothing dropped, nothing duplicated), and each
phase link in the index resolves to a real file. Confirm the file list back to the user.

</completeness_contract>

<action_safety>

Rewriting the original file is destructive. Before writing anything, present the proposed
breakdown - phase names, scope, and which parts of the original go where - and get the user's
confirmation. With `--dry-run`, stop after presenting the breakdown and write nothing.

If `<basename>-phaseN.md` files already exist beside the plan, warn before overwriting them.

</action_safety>

<boundary_logic>

Find the seams the plan already has rather than imposing your own:
- Milestones, numbered stages, or "first… then…" sequencing
- Dependency order - phase B can't start until phase A's output exists
- Distinct subsystems or surfaces that are worked on separately

Each phase should be a coherent chunk of work toward one goal, ideally verifiable on its own.
Aim for phases that each load comfortably without dominating the window - a rough gauge, not a
rule.

Two failure modes to avoid in both directions:
- **Too coarse:** if one "phase" is still huge, it has sub-phases inside it - find the seam
  within and split again.
- **Too fine:** many tiny phases mean constantly bouncing back to the index and losing the
  thread. Don't fragment work that's naturally done together.

</boundary_logic>

## Workflow

1. Read the target plan file (resolve it with Glob if the path is approximate).
2. Identify the phase boundaries using the seams the plan already implies. Decide what carried-
   forward state each phase needs to stand alone.
3. Present the proposed breakdown: phase names, one-line scopes, and a mapping of which parts of
   the original go into each phase. Wait for confirmation. Stop here if `--dry-run`.
4. Write each `<basename>-phaseN.md` phase file, moving the real content over and adding the
   Carried-forward and Done-when sections.
5. Rewrite the original file into the index (Overview, Phases list with links and statuses,
   Current). Mark every phase `not started` and leave Current empty - whoever picks the plan up
   next, user or agent, sets it when work begins.
6. Confirm the written file list back to the user.
