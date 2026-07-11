# ai-plugins

Claude Code plugin marketplace. Each plugin lives in `plugins/<name>/` with a
`.claude-plugin/plugin.json` manifest, a README, and one directory per skill under
`skills/<skill>/SKILL.md`. New plugins must be registered in `.claude-plugin/marketplace.json`
and listed in the root README's plugin table.

## Authoring skills

- Start from `docs/skill-scaffold.md`. Pick behavior-constraint slots with
  `docs/prompt-slots.md`; its author checklist is the review gate before a skill lands.
- Omit `model:` so the skill inherits the session model. Pin `haiku`/`sonnet` only for
  mechanical skills where reasoning quality isn't the product.
- Declare `allowed-tools` on any skill that reads or writes files.
- Cross-reference skills in colon form (`think:devils-advocate`), matching the installed
  namespace.
- Don't hardcode model names in skill content - describe tiers by capability so the text
  doesn't rot.
- Completeness contracts must define the honest-negative case: what the skill says when the
  technique yields nothing worth reporting.
- Skills that write files confirm only on real conflicts (an existing file, a destructive
  rewrite), not on every run.

## Conventions

- `_*.md` files are gitignored drafts (underscore-prefix convention).
- Plugin READMEs use the `Skill | Purpose | When to reach for it` table.
- Plugins are versioned by git commit - no version fields in plugin.json or marketplace
  metadata.
