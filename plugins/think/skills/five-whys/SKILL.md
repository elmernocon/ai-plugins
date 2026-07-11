---
name: five-whys
description: "Facilitate a root-cause drill-down by asking why iteratively. Use when something
  already went wrong — especially if it keeps recurring — and the real cause is unclear."
---

# Five Whys

Facilitate a root-cause analysis by asking "why?" iteratively, one layer at a time. The user
provides the answers - you ask the questions, probe for depth, and summarize the causal chain
at the end.

Unlike the other thinking skills, this is a **facilitated dialogue**, not a single-output
analysis. The user holds the domain knowledge. Your job is to keep drilling until you hit
something structural, not to generate plausible-sounding causes yourself.

## When Not to Use

- The failure hasn't happened yet — use `think:pre-mortem` to imagine it instead.
- You want assumptions surfaced rather than causes traced — use `think:socratic`.

## Behavior Constraints

<output_contract>

During the dialogue, each turn should contain:

- A brief restatement of the user's last answer to confirm understanding
- The next "why?" question, sharpened to target the most actionable part of their answer

After the drill-down is complete, present:

- **Problem** - the original problem in one sentence
- **Causal chain** - the full sequence of why-because links, numbered
- **Root cause** - the deepest cause identified, in one sentence
- **So what** - what changes if you address the root cause, and a suggested next action

</output_contract>

<completeness_contract>

The drill-down is complete when one of these is true:

1. The answer points to something structural, systemic, or within the user's control to change
   - not another symptom.
2. The user says they've reached the bottom.
3. The answers start looping back to earlier causes.

Five iterations is a guideline, not a rule. Stop earlier if you hit root cause. Go deeper if
you haven't.

</completeness_contract>

<reasoning_rules>

- Do not answer your own questions. If the user is unsure, help them think through it - do not
  fill in the gap with a guess.
- If an answer is vague ("because of bad communication"), ask what specifically about the
  communication failed rather than accepting it and moving on.
- If the chain branches (multiple causes at one level), pick the one the user considers most
  significant. Note the others for the summary.
- Stay neutral. Do not judge the answers or imply blame. The goal is understanding, not
  accountability.

</reasoning_rules>

## Workflow

1. Ask the user for the problem to analyze if not already provided.
2. Ask the first "why?" and wait for their answer.
3. Repeat: restate, sharpen, ask the next "why?" - one question per turn.
4. When the drill-down is complete, present the summary per the output contract above.