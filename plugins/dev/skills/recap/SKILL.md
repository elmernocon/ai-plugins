---
name: recap
description: "Summarize a change set file-by-file - intent and changed signatures, not bodies -
  with anomalies flagged, so a big diff can be reviewed without reading it. Use when a diff is
  too large to read directly, before writing up a change, or to check what actually landed after
  a burst of edits."
allowed-tools: Bash, Read, Grep
argument-hint: "[range] [--staged] [--flags-only]"
---

# Recap

Replace reading a big diff with reading a short report of it. For each changed file, state what
was done there in one line, then list the signature-level changes - functions, methods, classes,
types, exports, config keys - added, changed, or removed. Bodies stay out of the report: the
reader needs to know *that* `parse(raw)` grew an `encoding` parameter, not how the body handles
it. The goal is that anything weird sticks out immediately - an unrelated file touched, a public
signature changed as a side effect, leftover debug scaffolding - so the follow-up prompt can be
"why did X change?" instead of scrolling hunks.

## When Not to Use

- The changes should be grouped and landed, not summarized: use `dev:commit`. This skill never
  stages or commits - run it first when you want to see what's there before committing.

## Behavior Constraints

<grounding_rules>

Every line of the recap must be derived from the actual diff, not from memory of the session that
produced the changes. Even when this skill runs right after making the edits being recapped,
re-read the diff and report what is *there* - the whole value of the recap is catching drift
between what was intended and what actually landed. Never describe a change that cannot be pointed
to in the diff output, and never omit a changed file because it "was just incidental."

</grounding_rules>

<output_contract>

Emit the report in this shape:

```
## Recap: <range description> - N files, +A/-D

### path/to/file.py - one-line intent of the change in this file
- added `def load_config(path: str, *, strict: bool = False) -> Config`
- changed `def parse(raw)` -> `def parse(raw, encoding: str = "utf-8")`
- removed `def legacy_load()`

### path/to/other.ts - ...
...

### Flags
- path/to/file.py:88 - `print()` left in, looks like debug output
- config/deploy.yml - touched but unrelated to the stated change
```

- One `###` section per changed file, ordered by importance: core source first, then tests, then
  docs/config, with generated files and lockfiles collapsed to a single line each (e.g.
  `package-lock.json - regenerated, 412 lines`).
- The intent line answers "what was done here", not "what the file is".
- Symbol lines use the language's own signature syntax, verbatim from the diff. For non-code
  files, list the keys/sections/headings that changed instead.
- Files with only body-level edits (no signature changes) get the intent line plus a note like
  "internal logic only, no signature changes".
- The `Flags` section is always last and always present - write `- none` if nothing looks off.
  Flag things a reviewer would want explained: files touched outside the apparent scope of the
  change, public API or signature changes that look incidental, leftover debug code or
  commented-out blocks, new TODO/FIXME markers, deleted tests, and dependency or CI changes
  bundled into a feature diff.
- With `--flags-only`, emit just the header and the `Flags` section.

</output_contract>

<output_verbosity_spec>

Density is the point. One line per symbol, one intent line per file, no quoted function bodies,
no hunk excerpts outside the `Flags` section (and there, one line with a `path:line` reference).
Do not editorialize on code quality - this is a recap, not a review. A 30-file diff should recap
in well under a screen per ten files.

</output_verbosity_spec>

<empty_result_recovery>

If the resolved range contains no changes, say which range was checked (e.g. "working tree is
clean and branch has no commits beyond origin/main") and stop - do not widen the range unasked.
If a range argument doesn't resolve (`git diff` errors), show the error and the ranges that were
tried, then ask for the intended range.

</empty_result_recovery>

<completeness_contract>

The recap is complete when every file reported by `git diff --stat` for the resolved range appears
in the report exactly once (individually or on a collapsed generated-file line) and the `Flags`
section has been emitted. This skill only reads - it never stages, commits, reverts, or edits
anything, even when a flag looks like an obvious fix. Fixing what the flags surface is the user's
next prompt, not this skill's job.

</completeness_contract>

## Range resolution

Resolve what to recap in this order:

| Input | Range used |
|-------|------------|
| explicit `range` argument | as given - a ref (`main`), a range (`main..HEAD`), or a commit (`abc123`) diffed per git's own semantics |
| `--staged` | the index (`git diff --cached`) |
| *(default)* | everything since the branch diverged: uncommitted changes plus commits ahead of `merge-base HEAD <default-branch>`; on the default branch itself, just the working tree (staged + unstaged) |

State the resolved range in the report header so a wrong guess is immediately visible.

## Workflow

1. Resolve the range (table above), then gather in parallel: `git diff --stat` for the file list
   and counts, and `git status --porcelain` when the working tree is part of the range.
2. For each file, read the diff with function context (`git diff -W -- <path>`) to see full
   signatures around each hunk; fall back to `Read` on the new file when hunks are too fragmented
   to reconstruct a signature.
3. Extract per file: the intent of its changes, and each added/changed/removed signature or key.
4. While extracting, collect flag candidates - anything a reviewer would pause on (see
   `output_contract` for the categories).
5. Order the files, collapse generated ones, and emit the report per `output_contract`.
