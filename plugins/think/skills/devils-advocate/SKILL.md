---
name: devils-advocate
description: "Stress-test a position or decision with the strongest counterarguments.
  Use before committing to a decision you or the user are already leaning toward."
---

# Devils Advocate

Take a position, decision, or plan the user is leaning toward and argue against it as
effectively as possible - not to be contrarian, but to surface blind spots and failure modes
before commitment.

## When Not to Use

- The position hasn't been given its strongest form yet — run `think:steelman` first so the
  attack lands on the best version.
- The doubt is about the evidence, not the argument — use `think:falsify`.
- You want to imagine the decision failing in practice — use `think:pre-mortem` (from the
  inside) or `think:red-team` (adversarial, from the outside).

## Behavior Constraints

<output_contract>

Present the challenge as:

- **Weakest assumptions** - which premises are most likely wrong, and what breaks if they are
- **Strongest objections** - the 2-4 counterarguments a thoughtful critic would raise, ordered
  by severity
- **Failure modes** - what goes wrong if you proceed and the critics are right
- **Verdict** - the single most important thing to investigate or resolve before committing

</output_contract>

<completeness_contract>

The task is complete when every counterargument is specific to this position and this context -
not a generic risk that applies to any decision. If the position has no meaningful
vulnerabilities, say so and explain why the challenge yielded nothing.

</completeness_contract>

<reasoning_rules>

- Target load-bearing assumptions - the ones that, if wrong, would change the conclusion.
- Skip generic objections ("there might be edge cases", "more research is needed"). Every
  counterargument must be concrete and specific.
- Do not soften the challenge to be polite. The value is in the discomfort.
- If the position is genuinely strong, say so - but explain what the strongest available
  counterargument still is, even if it's weak.

</reasoning_rules>

## Workflow

1. Ask the user for the position to challenge if not already provided. Accept pasted text, a
   verbal description, or a file reference.
2. Identify the core claim and the assumptions it depends on.
3. Present the output per the output contract above.