# ai-plugins

Personal collection of AI plugins.

## Plugins

| Plugin | Description |
|--------|-------------|
| [context](plugins/context/README.md) | Skills for managing and working with context in AI sessions |
| [dev](plugins/dev/README.md) | Skills for everyday developer workflows |
| [learn](plugins/learn/README.md) | Skills for durable understanding through navigable curricula and guided hands-on building |
| [prompt](plugins/prompt/README.md) | Skills for designing, evaluating, and optimizing AI prompts |
| [steer](plugins/steer/README.md) | Reorient responses with inline `>code` steering tokens |
| [think](plugins/think/README.md) | Skills for structured thinking and reasoning |

## Installation

### Claude Code

Add this repository as a plugin marketplace:

```sh
claude plugin marketplace add elmernocon/ai-plugins
```

Then install individual plugins:

```sh
claude plugin install context@en
claude plugin install dev@en
claude plugin install learn@en
claude plugin install prompt@en
claude plugin install steer@en
claude plugin install think@en
```

Once installed, skills are available under their plugin namespace (e.g. `/context:handover`, `/prompt:optimize`, `/think:reframe`).

### Updating

These plugins aren't pinned to a version number - each is versioned by its git commit, so every push to this repository is a new version. To pull the latest:

```sh
claude plugin marketplace update en   # refresh the catalog
claude plugin update context@en       # update a specific plugin
```

Or enable auto-update for the marketplace from the `/plugin` interface (Marketplaces tab) to receive updates automatically at startup.
