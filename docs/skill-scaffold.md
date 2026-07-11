# Skill Scaffold

```md
---
name: your-skill-name                    # Required. Matches the skill directory name.
description: "What this skill helps do. Use when [trigger]." # Required. Capability + trigger clause.
allowed-tools: Read, Grep                # Optional. Canonical tool names only.
model: sonnet                            # Optional. Pin only mechanical skills (haiku/sonnet);
                                         # omit so judgment-heavy skills inherit the session model.
argument-hint: "[args]"                  # Optional. Autocomplete hint.
# context: fork                          # Optional. Add only when delegating to an agent.
# agent: your-agent-name                 # Optional. Requires context: fork.
---

# Your Skill Title

[Give a one-paragraph overview of the workflow.]

## When Not to Use

<!-- Optional. Include when sibling skills overlap with this one: one bullet per situation,
     naming the sibling (`plugin:skill`) to use instead. Omit when there is nothing to
     disambiguate. -->

## Behavior Constraints

<!-- Consult docs/prompt-slots.md to select behavioral constraint slots. -->

## Workflow

1. [Step 1]
2. [Step 2]
3. [Step 3]
```
