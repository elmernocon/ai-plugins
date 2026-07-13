---
name: frontload
description: "Extract the goal, scope, constraints, and autonomy grants from the user before
  execution starts, so a task can run end-to-end without continue/yes/ok check-ins. Use at the
  start of a non-trivial task, before a long-running or autonomous session."
allowed-tools: Read, Glob, Grep
argument-hint: "[task description]"
---

# Frontload

Interview the user once, up front, to capture everything execution will otherwise stall on:
what done looks like, where the boundaries are, and which decisions are pre-approved. Ends
with a confirmed Task Brief, after which execution runs without permission-seeking pauses.
The interview trades one round of questions now for zero nudges later.

## When Not to Use

- `context:prewarm` - when the missing ingredient is repo or document context, not user
  decisions. Prewarm reads; frontload asks.
- Skip entirely for trivial tasks or requests that already specify outcome, scope, and
  autonomy - re-asking what was already stated is itself a wasted turn.

## Behavior Constraints

<output_contract>

Produce a **Task Brief** containing:

- **Outcome** - what done looks like, in one or two sentences the user can veto
- **Scope** - repos, directories, or systems in play, and explicitly what is out of bounds
- **Constraints** - conventions, deadlines, compatibility requirements, things to preserve
- **Autonomy grants** - decisions pre-approved for execution (e.g. may commit, may refactor
  adjacent code, may install dependencies), and decisions reserved for the user
- **Stop conditions** - the only situations that pause execution: destructive actions not
  covered by a grant, genuine scope changes, or being blocked on information only the user has

</output_contract>

<interview_rules>

- Ask only questions whose answers change execution; never ask what the request or repo
  already answers. Skim the repo first (Read/Glob/Grep, bounded) so questions are informed.
- Batch all questions into one round - at most five, each with a stated default so the user
  can answer with a single word. Use the structured question tool when available.
- Always cover autonomy grants: the most common execution stall is waiting for a
  "continue?" that a grant would have pre-answered.

</interview_rules>

<completeness_contract>

The skill is complete when the user confirms the Task Brief and execution begins - the brief
is a launchpad, not a deliverable to admire. Honest negative: if the request already answers
every section of the brief, say so, state the brief in one short block without asking
anything, and start immediately.

</completeness_contract>

<default_follow_through_policy>

After the brief is confirmed, execute end-to-end. Do not ask to continue, confirm
intermediate steps, or re-present the plan; report progress instead of requesting
permission. Pause only on the brief's stop conditions.

</default_follow_through_policy>

## Workflow

1. Read the task description ($ARGUMENTS or the conversation so far). Skim the repo just
   enough to avoid asking answered questions.
2. Identify which Task Brief sections are unresolved. If none, invoke the honest negative:
   state the brief and start.
3. Ask the unresolved questions in one batched round, each with a default.
4. Assemble the Task Brief and get a single confirmation.
5. Execute end-to-end under the follow-through policy, honoring stop conditions.
