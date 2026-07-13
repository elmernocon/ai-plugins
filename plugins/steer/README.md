# steer

Reorient a response with short `>code` tokens instead of retyping the request.

Unlike the other plugins here, `steer` is **trigger-driven**: its one skill fires when a message
is, or ends in, standalone `>code` tokens - no slash command needed. That auto-firing is why it
lives in its own plugin: installing it changes passive behavior, so it should be opt-in and easy
to disable on its own.

Detection is belt-and-braces: a `UserPromptSubmit` hook regex-matches trailing/standalone codes
and injects a "steering codes detected" reminder, so firing doesn't depend on the model noticing
a two-character gesture. Hooks load at session start - restart (or start a new session) after
installing or updating.

## Why `>` and not `#`

The Claude Code input line intercepts three leading characters before the message reaches the
model (or any hook): `#` (memorize shortcut), `!` (bash mode), and `/` (commands). A standalone
`#code` follow-up therefore never arrives. `>` has no input-mode collision, so `>code` works both
appended and standalone.

## Skills

| Skill | Purpose | When it fires |
|-------|---------|---------------|
| `steer` | Read inline `>code` tokens as steering directives | Automatically, when a message is or ends in standalone `>codes` (hook-assisted) |
