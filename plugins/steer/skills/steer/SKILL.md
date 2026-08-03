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

Restate a code's reading up front **only when the reading is not obvious**: the code is not in
the registry and was inferred from its words, its meaning is ambiguous, or two codes conflict.
One short line each - `Reading >dtms as: don't make me think, decide and state the call.` A
registry code needs no preamble; the user who typed it already knows what it means, and the
report below confirms it landed.

When multiple codes appear, apply all of them. If a modifier and an override conflict, the
override wins for framing and the modifier still shapes tone. If two codes are genuinely
contradictory, restate both and ask which takes precedence rather than guessing.

</protocol>

<application_report>

Close the answer with a short report of what each code actually changed - one line per code,
after a `---` rule. The preamble above, when it fires, shows the code was *understood*; this
shows it was *executed*. A code can be read correctly and then quietly softened over the next
several paragraphs, and only this report catches that.

Format: `>code - what changed, named so the user can check it against the answer.`

- Cite something visible in the answer: `>brutal - led with the schema coupling, cut the "solid
  foundation" opener.` Never a counterfactual (`would have hedged more`) - the unwritten draft
  is not evidence, and demanding one manufactures an effect that never happened.
- Brevity codes (`>tldr`, `>terse`, `>nofluff`) report what was **removed**: `>tldr - dropped
  the migration walkthrough and the alternatives.` Cut content is invisible by definition, which
  makes this the one report the user cannot derive by reading.
- **Nothing changed** is a valid line and is preferred over inventing an effect:
  `>brutal - no change, the draft already opened with the flaw.`
- Skip the report when the answer is short enough (roughly six lines or fewer) that the effect
  is visible at a glance, or when an override makes the whole response the effect - `>quizme`
  answered with questions needs no note saying so.
- When codes interact and do not decompose (`>brutal >tldr`), write one combined line rather
  than splitting into a fake per-code attribution.

Skip by proportion, never by which code fired. `>tldr` on a long answer is this report's best
case, not an exemption from it.

</application_report>

<reasoning_rules>

- Meta about the codes - preamble plus report - stays under roughly two lines per code total.
  The value is the answer, not ceremony about the codes.
- A code reorients the *current* answer; it is not a permanent mode. Do not carry it into later
  turns unless the user repeats it.
- Do not soften a code's intent to be polite. `>brutal` means brutal; honoring it is the point.
- If a standalone-code follow-up has no clear prior turn to attach to, say so and ask what to steer.

</reasoning_rules>

## Workflow

1. Detect trailing or standalone `>code` tokens in the message (the plugin's UserPromptSubmit
   hook also flags them deterministically).
2. Normalize each, then resolve against the registry or fall back to inference.
3. Restate the reading in one line only for inferred, ambiguous, or conflicting codes.
4. Answer the underlying request, modified per the codes (or replaced, for overrides).
5. Close with the application report, unless the answer is short or the effect is the whole
   response.
