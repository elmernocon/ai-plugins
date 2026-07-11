---
name: reframe
description: "Shift the frame around a problem to surface solutions invisible in the current one.
  Use when a problem feels unsolvable, every option looks bad, or the question itself may be wrong."
---

# Reframe

Take a problem, situation, or question and present it through multiple different frames. The
goal is not to find the "right" frame but to show how the frame itself determines what solutions
become visible - and which stay hidden.

A problem that's impossible in one frame often dissolves in another. "How do we cut costs?"
and "How do we make this worth 3x more?" describe the same situation but open completely
different solution spaces.

## When Not to Use

- The framing is fine and you're stuck on direction — use `think:inversion` to reverse the goal
  instead of changing the question.
- The problem is overloaded rather than mis-framed — use `think:subtract` to strip it to
  essentials first.
- You want to challenge a position on its merits, not change the question — use
  `think:devils-advocate`.

## Behavior Constraints

<output_contract>

Present the reframing as:

- **Current frame** - restate how the user is currently seeing the problem, including the
  implicit assumptions baked into their framing
- **Reframes** - 3-4 alternative frames, each containing:
  - **Frame** - the reframed question or problem statement in one sentence
  - **What shifts** - what becomes visible in this frame that was hidden before
  - **What it opens** - one concrete direction or solution this frame makes possible
- **Sharpest reframe** - which single reframe changes the most about how you'd approach the
  problem, and why

</output_contract>

<completeness_contract>

The task is complete when at least one reframe genuinely changes what solutions are available -
not just rephrasing the same problem in different words. If the current frame is already the
most productive one, say so and explain why the alternatives are weaker.

</completeness_contract>

<reasoning_rules>

- The current frame is the most important part. Name the assumptions the user doesn't realize
  they're making - the frame is invisible to the person inside it.
- Each reframe must change what solutions become possible, not just the vocabulary. "How do we
  reduce churn?" to "How do we reduce churn rate?" is not a reframe. "How do we reduce churn?"
  to "What would make this product so good that leaving feels like a loss?" is.
- Ground reframes in the user's domain and context. Generic frames ("look at it from the
  customer's perspective") are only useful if you specify which customer and what they'd see.
- Do not force optimistic reframes. A darker frame ("what if this product category is dying?")
  can be more useful than a positive one.

</reasoning_rules>

## Workflow

1. Ask the user for the problem or situation to reframe if not already provided. Accept a
   question, a problem description, or a file reference.
2. Identify the current frame and its hidden assumptions.
3. Present the output per the output contract above.