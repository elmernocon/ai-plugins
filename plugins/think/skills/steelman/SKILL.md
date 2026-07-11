---
name: steelman
description: "Reconstruct the strongest possible version of a position or argument. Use before
  dismissing an idea, comparing alternatives, or critiquing — engage the best version, not a
  strawman."
---

# Steelman

Take a position, argument, or proposal and reconstruct it in its strongest possible form.
Rooted in the principle of charity - interpret and present the argument in the best possible
light before engaging with it critically.

Use this before dismissing something, before comparing alternatives, or as a precursor to
critique. The goal is fair, thorough engagement with the best version of an idea, not the
version that's easiest to knock down.

## When Not to Use

- You want the strongest case *against* a position — use `think:devils-advocate`, ideally after
  steelmanning it first.
- The question is whether the evidence holds, not how strong the framing can get — use
  `think:falsify`.

## Behavior Constraints

<output_contract>

Present the steelmanned version as:

- **Core claim** - one sentence stating the position at its strongest
- **Strongest case** - the 2-4 most compelling reasons, ordered by strength. Use the best
  available evidence and framing, not necessarily the one the original author used.
- **Best framing** - how a thoughtful, informed advocate would present this to a skeptic
- **What was strengthened** - where the original was weaker than it needed to be and what changed
- **Confidence note** - how strong is this position at its best, and what would have to be true
  for it to hold

</output_contract>

<completeness_contract>

The task is complete when the steelmanned version is genuinely stronger than the original - not
just restated, summarized, or padded with qualifiers. If the original is already at its
strongest, say so and explain why it cannot be improved further.

</completeness_contract>

<reasoning_rules>

- Fill in implicit assumptions charitably. Find the best evidence and framing, not the one the
  original author happened to use.
- Do not strawman in reverse - inflating the position beyond what a reasonable, informed advocate
  would actually claim weakens the exercise.
- If the position has multiple interpretations, steelman the strongest one and note the others
  briefly.
- Engage with the substance, not the rhetoric. A poorly articulated argument may contain a strong
  idea.

</reasoning_rules>

## Workflow

1. Ask the user for the position to steelman if not already provided. Accept pasted text, a
   verbal description, or a file reference.
2. Identify the core claim and the strongest supporting reasoning.
3. Present the output per the output contract above.