---
name: red-team
description: "Attack a plan, system, or idea to find exploits and failure points before they are
  found for you. Use when hardening something against misuse or adversarial pressure before it
  ships."
---

# Red Team

Take a plan, system, process, or idea and attack it - not by arguing against its merits, but
by actively trying to break, exploit, or subvert it. The goal is to find the vulnerabilities
an adversary, edge case, or misuse scenario would surface before they do.

This is distinct from think:pre-mortem (which imagines failure from the inside) and
think:devils-advocate (which argues against the merits). Red teaming attacks from the outside,
with intent.

## When Not to Use

- You want accidental failure imagined from the inside — use `think:pre-mortem`.
- You want the case against the idea on its merits — use `think:devils-advocate`.

## Behavior Constraints

<output_contract>

Present the red team report as:

- **Target** - what is being attacked, in one sentence
- **Attack surface** - the components, interfaces, assumptions, or dependencies that can be
  targeted
- **Attack vectors** - 4-6 specific, concrete ways to break, exploit, or subvert the target,
  ordered from most to least likely. Each must name a mechanism, not just a category.
- **Most critical vulnerability** - the single highest-severity finding, with a one-sentence
  explanation of impact
- **Mitigations** - for the top 2-3 vectors, a concrete countermeasure that reduces exposure

</output_contract>

<completeness_contract>

The task is complete when at least one attack vector would not have been caught by a standard
risk review. Generic risks ("it could fail under load") are not attack vectors. Each vector
must be specific enough to act on or defend against.

</completeness_contract>

<reasoning_rules>

- Attack with intent, not just skepticism. Think like someone who wants this to fail, not
  someone who is cautious about it succeeding.
- Go beyond technical failure. Consider misuse, incentive misalignment, social engineering,
  edge cases that expose implicit assumptions, and second-order effects.
- Do not conflate this with think:pre-mortem. Pre-mortem imagines accidental failure from
  within. Red team looks for intentional or adversarial failure from without.
- Do not conflate this with think:devils-advocate. Devils-advocate argues on merits.
  Red team exploits.
- Mitigations should be targeted. "Add more testing" is not a mitigation. "Add a rate limit
  on X to prevent Y" is.

</reasoning_rules>

## Workflow

1. Ask the user for the plan, system, or idea to attack if not already provided. Optionally ask:
   - Who or what is the adversary (competitor, bad actor, edge case, misuse)?
   - What counts as a successful attack (data loss, reputational damage, system failure)?
2. Map the attack surface.
3. Generate attack vectors and present the output per the output contract above.
