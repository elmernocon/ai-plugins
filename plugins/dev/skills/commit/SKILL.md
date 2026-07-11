---
name: commit
description: "Group working-tree changes into atomic, conventional commits, matching the repo's
  existing commit style. Use when uncommitted changes have accumulated and are ready to land."
allowed-tools: Bash, Read, Grep
argument-hint: "[--split=file|hunk|staged] [--interactive]"
---

# Commit

Turn an uncommitted working tree into a sequence of atomic commits with conventional-commit
messages. The style is not assumed - it is learned from the repo's own history, so the commits
you produce look like the ones already there. Each commit should be one logical change that
could be reverted on its own without dragging unrelated work with it.

## Behavior Constraints

<grounding_rules>

Before writing any message, read the repo's recent history with `git log --oneline -n 30` and let
it set the conventions, rather than imposing a fixed template:

- Which types actually appear (`feat`, `fix`, `chore`, `docs`, `refactor`, `test`, etc.) - use the
  set the repo uses, not a canonical list it doesn't follow.
- Whether scopes are used and how they're named (`feat(auth):` vs `feat:`). Match the prevailing
  habit; don't introduce scopes into a repo that has none.
- Subject casing, length, and tense (most repos use imperative mood, lowercase, no trailing
  period - but defer to what you observe).

If the history is empty or clearly inconsistent (no discernible convention), fall back to standard
Conventional Commits and say so, so the user knows you're setting a precedent rather than following
one.

</grounding_rules>

<output_contract>

Each commit message uses the form:

```
type(scope): subject

[optional body explaining what and why, wrapped at ~72 cols]
```

- `type` is drawn from the set observed in the repo's history.
- `scope` is included only if the repo uses scopes; keep it short and derived from the area changed.
- `subject` is imperative, concise, and carries no trailing period.
- Add a body only when the change isn't self-explanatory from the subject - explain *why*, not a
  restatement of the diff.

Before committing, present the full plan: the ordered list of commits, the files (or hunks) in
each, and the message for each. After committing, show the resulting `git log --oneline` for the
new commits so the user can see what landed.

</output_contract>

<action_safety>

Committing changes the repository state, so never commit without showing the plan and getting
explicit approval first. Specifically:

- Never run `git push` - this skill records local history only. Pushing is the user's call.
- Never amend, rebase, or alter existing commits. Only create new ones on top of the current HEAD.
- If the working tree is dirty in ways the chosen `--split` mode won't handle cleanly (e.g.
  partially staged files in `--split=staged`), surface that and ask rather than guessing.
- If a pre-commit hook fails, stop and report the failure with its output - don't retry with
  `--no-verify` unless the user asks.

</action_safety>

<completeness_contract>

The task is done when the intended changes are committed, the plan was approved before any commit
ran, and the resulting commits were shown back to the user. "Done" does not require a clean working
tree - the user may intentionally leave some changes uncommitted (and `--split=staged` only ever
touches what's staged). State clearly what was committed and what, if anything, remains uncommitted.

</completeness_contract>

## Split modes

The `--split` argument controls how aggressively the working tree is divided into commits. Default
is `file` when the flag is absent.

| Mode | Behavior |
|------|----------|
| `file` *(default)* | Group whole files into logical commits and stage them by pathspec. Safe and predictable. A single file with mixed concerns goes wholesale into one commit. |
| `hunk` | Use patch-level staging (`git apply --cached` with crafted patches, or `git add -p`-style selection) to split mixed changes *within* a file across separate commits. Truly atomic, but verify each commit's staged diff before committing since partial staging is easy to get wrong. |
| `staged` | Don't regroup anything. Write one conventional message for whatever is already staged and commit just that. Use when the user has already curated the index themselves. |

`--interactive` changes the approval granularity: instead of approving the whole plan at once,
present each commit one at a time and let the user confirm or edit its message and contents before
it's created.

## Workflow

1. Gather state in parallel: `git status --porcelain`, `git diff` (unstaged), `git diff --cached`
   (staged), and `git log --oneline -n 30`. If there's nothing to commit, say so and stop.
2. Infer the repo's commit convention from the log (per `grounding_rules`).
3. Plan commits according to the `--split` mode:
   - `file`: cluster changed files into logical groups (e.g. a feature's source + its tests + its
     docs may be one commit, or split if they're independently meaningful).
   - `hunk`: identify which hunks within files belong to which logical change.
   - `staged`: treat the current index as the single commit.
4. Draft a conventional message for each planned commit.
5. Present the plan (or, with `--interactive`, the first commit). Wait for approval.
6. On approval, for each commit in order: stage exactly its files/hunks, verify the staged diff
   matches the plan, then `git commit`. In `--interactive` mode, confirm each before proceeding.
7. Show the new commits with `git log --oneline` and note anything left uncommitted.
