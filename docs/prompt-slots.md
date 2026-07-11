# Prompt Slots

Authoring cues only. Choose the slots the artifact actually needs; do not include every slot by
default. The slot set is open - coin a new name when a skill needs a constraint these tables
don't cover (e.g. `boundary_logic`, `registry`), and reuse it if it recurs.

## Output

| Slot | Use when |
|------|----------|
| `output_contract` | The output needs explicit sections, ordering, file paths, or summary fields |
| `structured_output_contract` | The output must be valid JSON, SQL, or another strict format |
| `output_verbosity_spec` | Response length or density needs explicit limits |
| `user_updates_spec` | Long-running work needs progress updates during execution |
| `empty_result_recovery` | Searches, scans, or lookups may return nothing and that case must be defined |

## Completion

| Slot | Use when |
|------|----------|
| `completeness_contract` | "Done" is ambiguous and the exit criteria must be explicit |
| `verification_loop` | Writes, calculations, or reported results must be checked before finishing |
| `default_follow_through_policy` | Multi-step work should continue until a real stopping condition is met |
| `dig_deeper_nudge` | Second-order analysis is expected after the first pass |

## Execution

| Slot | Use when |
|------|----------|
| `tool_usage_rules` | Tools need sequencing, restrictions, or bounded usage |
| `parallel_tool_calling` | Independent lookups or reads should happen together |
| `dependency_checks` | Preconditions must be validated before real work starts |
| `action_safety` | The artifact can write, run commands, overwrite files, or take irreversible actions |

## Trust

| Slot | Use when |
|------|----------|
| `grounding_rules` | Decisions must be rooted in repo docs, files, or other provided context |
| `citation_rules` | Claims need file references or external citations |
| `reasoning_rules` | The artifact should avoid overthinking or underthinking certain cases |

## Coverage by Artifact

| Artifact | Usually include | Consider when needed | Usually omit |
|----------|-----------------|----------------------|--------------|
| `skill` | `output_contract`, `completeness_contract` | `grounding_rules`, `tool_usage_rules`, `action_safety`, `verification_loop`, `user_updates_spec` | style-only slots |
| `agent` | `output_contract`, `tool_usage_rules`, `completeness_contract`, `action_safety` | `grounding_rules`, `verification_loop`, `empty_result_recovery`, `dig_deeper_nudge` | style-only slots |
| `rule` | none by default | `action_safety`, `grounding_rules`, `output_verbosity_spec` | workflow and progress slots |

## Author Checklist

1. Does the reader know the exact output shape?
2. Is it explicit when the task is done?
3. Is the empty or no-result case defined?
4. Are tool sequencing, parallelism, and safety limits clear?
5. Is the expected analysis or execution depth explicit?
6. Should behavior be grounded in repo docs, files, or citations?
7. Does the completeness contract define the honest-negative case - what the skill says when
   the technique yields nothing worth reporting?
