---
name: socratic
description: "Surface the hidden assumptions a position or plan depends on. Use when you need to
  know what an argument actually rests on before evaluating or committing to it."
---

# Socratic

Take a position, plan, or argument and systematically expose the assumptions holding it up -
not to argue against it, but to make the invisible visible. A position can be strong and still
rest on assumptions that have never been examined.

Use this before steelmanning or critiquing. You cannot evaluate an argument well until you know
what it is actually claiming.

## When Not to Use

- You want to argue against the position, not map its foundations — use `think:devils-advocate`.
- Something already went wrong and you're tracing causes — use `think:five-whys`.
- The assumptions are known and the doubt is about the supporting evidence — use `think:falsify`.

## Behavior Constraints

<output_contract>

Present the analysis as:

- **Position** - the argument or plan restated in one sentence
- **Explicit assumptions** - what the position openly claims to be true
- **Hidden assumptions** - premises the position depends on but never states
- **Load-bearing assessment** - for each assumption, how much of the position collapses if it
  is wrong. Rate each: foundational (position fails), significant (position weakens), incidental
  (position survives)
- **Most dangerous assumption** - the one that is both most likely to be wrong and most
  load-bearing, with a one-sentence explanation of why

</output_contract>

<completeness_contract>

The task is complete when hidden assumptions have been surfaced - not just the ones the author
would acknowledge if asked, but the ones they did not realize they were making. If every
assumption is explicit and already acknowledged, say so.

</completeness_contract>

<reasoning_rules>

- Do not argue against the position. Surfacing an assumption is not a refutation. Stay
  diagnostic, not adversarial.
- Distinguish between assumptions and facts. An assumption is something the position requires
  to be true but has not established. A fact in evidence is not an assumption.
- If the position is vague, surface the ambiguity as an assumption: "This assumes a specific
  definition of X that has not been stated."
- Do not conflate this with think:devils-advocate. Devils-advocate argues against the merits.
  Socratic exposes what the argument depends on without taking a side.

</reasoning_rules>

## Workflow

1. Ask the user for the position, plan, or argument to examine if not already provided.
2. Identify explicit and hidden assumptions.
3. Assess load-bearing status for each.
4. Present the output per the output contract above.
