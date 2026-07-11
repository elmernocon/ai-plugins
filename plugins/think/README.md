# think

Structured thinking and reasoning skills.

## Skills

Each skill takes a problem, position, or decision and returns a specific type of analysis.

The skills are ordered by phase. You don't have to follow the phases sequentially - most sessions only need one or two skills. The phases show how the skills relate to each other and why the table is in this order.

| Phase | Skills | Purpose |
|-------|--------|---------|
| Orient | `reframe` → `inversion` | Frame the problem; reverse if still stuck |
| Reduce | `subtract` | Strip to essentials before going deep |
| Understand | `steelman` → `socratic` | Strengthen the position, then surface what it depends on |
| Critique | `devils-advocate` → `falsify` | Challenge the position, then audit the evidence |
| Stress-test | `pre-mortem` → `red-team` | Imagine failure from inside, then attack from outside |
| Diagnose | `five-whys` | Drill to root cause |

| Skill | Move | When to reach for it | Pairs well with |
|-------|------|----------------------|-----------------|
| `reframe` | Change the frame itself | When the problem feels unsolvable in its current framing | `inversion` |
| `inversion` | Reverse the goal | When stuck and conventional thinking isn't working | `reframe` |
| `subtract` | Remove to find what's essential | When a system, process, or idea feels overloaded | `socratic` |
| `steelman` | Strengthen a position | Before dismissing something or comparing alternatives | `devils-advocate` |
| `socratic` | Surface hidden assumptions | When you need to know what a position actually depends on | `devils-advocate`, `falsify` |
| `devils-advocate` | Challenge a position | Before committing to a decision | `steelman`, `red-team` |
| `falsify` | Test the evidence | When a claim is justified by evidence that hasn't been scrutinized | `socratic`, `devils-advocate` |
| `pre-mortem` | Imagine failure, work backwards | Before executing a plan | `red-team`, `devils-advocate` |
| `red-team` | Attack to find exploits | When hardening a plan, system, or idea against adversarial use | `pre-mortem`, `devils-advocate` |
| `five-whys` | Drill to root cause (facilitated) | When something goes wrong and keeps recurring | `socratic` |

## Patterns

### Perspective shift
`reframe` · `inversion` - both reframe the problem space; RF opens multiple lenses, IN reverses the goal

### Analytical loop
`socratic` → `devils-advocate` → `falsify` - surface assumptions first, challenge the position second, audit the evidence third

### Failure surface
`pre-mortem` · `devils-advocate` · `red-team` - same territory, different angles: PM from the inside, DA on the merits, RT adversarially

## Workflows

| Situation | Sequence |
|-----------|----------|
| Getting unstuck | `reframe` → `inversion` - try multiple frames first; if still stuck, reverse the goal |
| Before committing to a decision | `steelman` → `devils-advocate` - steelman first to argue against the strongest version, not a strawman |
| Stress-testing a belief | `socratic` → `falsify` - expose what the belief depends on, then test whether the evidence holds |
| Hardening a plan | `pre-mortem` → `red-team` - imagine internal failure first, then simulate external attack |
| Debugging a recurring problem | `socratic` → `five-whys` - surface assumptions before drilling into causes |
