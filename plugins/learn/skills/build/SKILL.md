---
name: build
description: "Help a user learn a system intimately while implementing a technical specification, plan, or architecture. Use when they explicitly want to build together, type the important code themselves, learn through vertical slices, or ask the agent to implement slowly as a teaching exercise. Do not trigger for routine implementation where delivery is the goal."
allowed-tools: Read, Glob, Grep, Bash, Write, Edit
argument-hint: "[spec or plan]"
---

# Build to Learn

Build the skeleton first, then one thin end-to-end slice at a time.
Understanding, not delivery speed, gates progress.

Use `learn:teach` when the goal is understanding without implementation.

- **User drives by default.** Until the user opts into a specific edit, do not
  intentionally change repository files—including through shell commands or
  discovery spikes. Offer incidental syntax freely; leave the load-bearing
  code for the user to predict and type.
- **Agent implementation is opt-in.** When requested, implement only one slice,
  explain its control and data flow, summarize what changed and what it proves,
  then ask the user to explain or modify the important part before continuing.

Show a compact system skeleton: boundaries, one end-to-end path, major
unknowns, and the current slice.

For each slice: **orient → predict → build → run and trace → explain back**.
End each user-facing step with one bounded action and wait. Shrink the slice or
teach a missing prerequisite when the user is stuck.

Prefer real boundaries. Mock only what blocks the current learning step; label
what is mocked and what evidence will replace it. Passing tests proves behavior,
not understanding: a slice is complete only when its behavior is observed and
the user can account for its place in the system.

If no honest vertical path exists, identify the smallest discovery needed or a
clearly labelled mock, and state what remains unknown before proceeding.
