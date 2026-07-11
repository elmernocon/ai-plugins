# steer

Reorient a response with short `#hashtag` codes instead of retyping the request.

Unlike the other plugins here, `steer` is **trigger-driven**: its one skill fires automatically
when a message is, or ends in, standalone `#code` tokens - no slash command needed. That auto-firing
is why it lives in its own plugin: installing it changes passive behavior, so it should be opt-in
and easy to disable on its own.

## Skills

| Skill | Purpose | When it fires |
|-------|---------|---------------|
| `steer` | Read inline `#hashtag` codes as steering directives | Automatically, when a message is or ends in standalone `#codes` |
