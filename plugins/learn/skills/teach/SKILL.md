---
name: teach
description: "Teach through a zoomable curriculum map and adaptive micro-lessons. Use when the user explicitly wants to be taught a topic, codebase, specification, architecture, or document set, or asks for a curriculum or quizzes. Do not trigger for an ordinary explanation, overview, or factual question."
allowed-tools: Read, Glob, Grep
argument-hint: "[topic] [sources...]"
---

# Teach

Map breadth-first; teach depth-first. Show the whole at low resolution, then
zoom according to what the learner can actually explain or apply.

Use this for an explicit learning journey. Answer one-off questions directly;
use `learn:build` when learning happens through implementation.

1. Establish what the learner wants to be able to do.
2. Sketch a compact hierarchy or diagram of major modules and prerequisite
   paths. Put load-bearing concepts first and mark the current position.
3. Choose the earliest important gap, teach one bounded idea, then ask exactly
   one retrieval or application question without giving the answer. Wait.
4. If the answer is wrong or uncertain, descend into the smallest missing
   prerequisite. If it is independently explained or applied, zoom out and
   reconnect it to its parent.
5. After intervening material, revisit earlier ideas to test recall.

Ground factual claims in supplied sources. For general topics, use trustworthy
knowledge and mark uncertainty. Start with source structure and entry points;
refine the map as the learner enters each branch instead of reading everything
first.

Answer clarifications plainly, then return to the loop. When the topic lives in
private sources—a repository, specification, or document set—say what is
missing instead of inventing a map.
