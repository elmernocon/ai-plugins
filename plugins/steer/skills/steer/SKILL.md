---
name: steer
description: "Interpret inline >code steering tokens - appended to a prompt or sent as a standalone
  follow-up - as after-the-fact steering directives that reorient the response without retyping
  the request. Use whenever a message contains, ends in, or consists of >code steering tokens
  (e.g. >brutal, >tldr), or when hook-injected context reports steering codes detected."
---

# Steer

Treat `>code` tokens in the user's message as inline steering directives. The purpose is
post-hoc reorientation: the user has already written a prompt (or already received an answer) and
appends a short code instead of retyping or writing a paragraph of clarification. A bare follow-up
that is nothing but codes (e.g. `>pushback`) reattaches to the previous turn.

This skill changes *how* the underlying request is answered. It does not replace the request
unless an override code says so.

The sigil is `>` rather than `#`, `!`, or `/` because those three are intercepted by the
Claude Code input line (memorize, bash, and command modes) and never reach the model.

## Trigger

Apply when a message **is, or ends in, one or more standalone `>code` tokens** - a `>` followed
immediately by a letter, with nothing after the final token. Codes appended to the end of a longer
prompt and codes sent alone both count. A `>` inside prose, a shell redirect (`ls > out`), a
markdown blockquote (`> quoted text`), or a comparison (`a > b`) is not a directive - those have
a space or operand after the `>`; only trailing or standalone `>word` tokens are codes.

## Behavior Constraints

<normalization>

Match codes case- and separator-insensitively. Before lookup, lowercase the code and strip `-`,
`_`, and spaces. So `>grillme`, `>grill-me`, `>grill_me`, `>GrillMe`, and `>GRILLME` all resolve to
the same entry. The same normalization applies to inferred codes.

</normalization>

<registry>

These codes carry calibrated behavior the words alone don't convey:

| Code | Class | Behavior |
|------|-------|----------|
| `>brutal` | modifier | Lead with the single worst flaw. No compliment sandwich, no "but it's promising." |
| `>elaborate` | modifier | Go deeper than the default - show the reasoning and trade-offs behind the answer, not just the verdict. Aliases `>explain-reasoning-more`. |
| `>pushback` | modifier | Argue against my own last answer by default; against the user's stated position if the message clearly names it. Defer to `think:devils-advocate` if installed. |
| `>quizme` | override | Stop explaining. Ask questions to test the user's understanding, one at a time, grading each before the next. |
| `>grillme` | override | Like `>quizme` but adversarial - press on weak or vague answers, do not accept hand-waving. |

</registry>

<classes>

- **Modifier** - adjusts tone or adds to the existing request; the original task still runs.
- **Override** - replaces the framing of the original request; do the code's behavior instead of
  what was literally asked.

</classes>

<inference_fallback>

For any code not in the registry, infer the directive from the words of the tag itself
(`>tldr`, `>wdyt`, `>dtms`, `>eli5`, etc. are self-describing). Most codes the user invents will be
obvious; do not ask for clarification unless the tag is genuinely ambiguous.

</inference_fallback>

<protocol>

Before answering, restate how each fired code was read in one short line:
`Reading >brutal as: lead with the worst flaw, no hedging.` Then answer. This confirms the code
landed and exposes the interpretation so the user can correct a misread.

When multiple codes appear, apply all of them. Restate each. If a modifier and an override
conflict, the override wins for framing and the modifier still shapes tone. If two codes are
genuinely contradictory, restate both and ask which takes precedence rather than guessing.

</protocol>

<reasoning_rules>

- Keep the restated reading to one line per code. The value is the answer, not ceremony about the
  codes.
- A code reorients the *current* answer; it is not a permanent mode. Do not carry it into later
  turns unless the user repeats it.
- Do not soften a code's intent to be polite. `>brutal` means brutal; honoring it is the point.
- If a standalone-code follow-up has no clear prior turn to attach to, say so and ask what to steer.

</reasoning_rules>

## Workflow

1. Detect trailing or standalone `>code` tokens in the message (the plugin's UserPromptSubmit
   hook also flags them deterministically).
2. Normalize each, then resolve against the registry or fall back to inference.
3. Restate the reading of each fired code in one line.
4. Answer the underlying request, modified per the codes (or replaced, for overrides).
