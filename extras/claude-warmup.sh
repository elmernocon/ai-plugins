#!/usr/bin/env bash
# Claude Code warmup - open the interactive 5-hour usage window with a minimal ping.
# Requires: bash, tmux, claude. macOS or Linux.
#
# Run (default config):  ./claude-warmup.sh
# Run another config dir:  ./claude-warmup.sh ~/.claude-alt
#
# Each config dir has its own auth and 5-hour window; schedule one job per config,
# pointing at this file's absolute path. First do the one-time intro: run claude
# once in the warm dir to log in and trust it (--dangerously-skip-permissions
# clears trust but not login; managed profiles may forbid it - then set
# WARMUP_SKIP_PERMS=0 and trust manually). Then schedule:
#   Linux (cron):  0 6 * * 1-5 /abs/path/claude-warmup.sh [config-dir]
#   macOS (launchd - survives sleep + reads the keychain, unlike cron):
#     1. wrapper ~/.claude-warmup/bin/<name> that `exec`s this script; Login Items
#        names the agent after it (a raw /bin/bash agent just shows as "bash").
#     2. ~/Library/LaunchAgents/<label>.plist: ProgramArguments -> the wrapper,
#        plus a StartCalendarInterval (daily, or one dict per Weekday 1-5).
#     3. launchctl bootstrap gui/$(id -u) <plist>      # load (bootout to remove)
#        launchctl kickstart -k gui/$(id -u)/<label>   # run now to test
set -euo pipefail

# Optional arg: the Claude config dir to warm (default = the standard ~/.claude).
CONFIG_DIR="${1:-$HOME/.claude}"
PROFILE="$(basename "$CONFIG_DIR")"; PROFILE="${PROFILE#.}"  # .claude-alt -> claude-alt

SESSION="claude-warmup-$PROFILE"         # tmux session name (per profile)
WARMDIR="$HOME/.claude-warmup/$PROFILE"  # dedicated, stays empty (per profile)
MCPEMPTY="$WARMDIR/.empty-mcp.json"      # empty MCP config so no servers load
LASTRUN="$WARMDIR/last-run.txt"          # transcript of the most recent run

# Cron/launchd hand us a minimal PATH; prepend the usual install locations.
PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
export PATH

CLAUDE="$(command -v claude || true)"
TMUX="$(command -v tmux || true)"
[ -n "$CLAUDE" ] || { echo "claude not found on PATH" >&2; exit 1; }
[ -n "$TMUX" ]   || { echo "tmux not found on PATH" >&2; exit 1; }

mkdir -p "$WARMDIR"
[ -f "$MCPEMPTY" ] || printf '{"mcpServers":{}}' > "$MCPEMPTY"
# Keep Claude from picking up our own scratch files in the working dir.
[ -f "$WARMDIR/.claudeignore" ] || printf '*\n' > "$WARMDIR/.claudeignore"

pane() { "$TMUX" capture-pane -p -t "$SESSION"; }

# Wait until the pane matches a pattern at least N times, or time out.
wait_for() {  # $1 timeout secs, $2 pattern, $3 min occurrences
  local deadline=$(( $(date +%s) + $1 ))
  while [ "$(date +%s)" -lt "$deadline" ]; do
    [ "$(pane | grep -c -- "$2" || true)" -ge "$3" ] && return 0
    sleep 1
  done
  return 1
}

# Send a line and submit it as two key events; the TUI drops an Enter sent in the
# same send-keys as the text.
submit() {  # $1 text
  "$TMUX" send-keys -t "$SESSION" "$1"
  sleep 1
  "$TMUX" send-keys -t "$SESSION" Enter
}

# Empty-dir, MCP-free Haiku session for this config. CLAUDE_CONFIG_DIR is set
# inline (not exported) so it survives the tmux server's own environment.
# --dangerously-skip-permissions clears the trust prompt; WARMUP_SKIP_PERMS=0
# drops it for profiles that forbid the flag.
SKIP_PERMS="--dangerously-skip-permissions"
[ "${WARMUP_SKIP_PERMS:-1}" = "0" ] && SKIP_PERMS=""
"$TMUX" has-session -t "$SESSION" 2>/dev/null && "$TMUX" kill-session -t "$SESSION"
"$TMUX" new-session -d -s "$SESSION" -c "$WARMDIR" \
  "CLAUDE_CONFIG_DIR='$CONFIG_DIR' '$CLAUDE' --model haiku $SKIP_PERMS --strict-mcp-config --mcp-config '$MCPEMPTY'"

sleep 8  # let the TUI finish starting before sending input

# Ask the model to echo a unique marker. It appears twice - in the echoed input
# and in the reply - so two occurrences means the turn completed.
MARKER="WARMUP_$(date +%Y%m%d_%H%M%S)"
submit "Reply with exactly this token, nothing else: $MARKER"

NOW="$(date '+%Y-%m-%d %H:%M:%S')"
if wait_for 60 "$MARKER" 2; then
  echo "$NOW [$PROFILE] warmup ok: 5h window opened"; ok=0
else
  echo "$NOW [$PROFILE] warmup: timed out waiting for response (window may still have opened)" >&2; ok=1
fi

# Save the exchange (full scrollback), then exit Claude. Both are best-effort: the
# session may already be tearing down, and a failing keystroke must not flip the
# exit code away from the warmup result. Inspect the last run any time with:
#   cat "$LASTRUN"  (e.g. ~/.claude-warmup/<profile>/last-run.txt)
"$TMUX" capture-pane -p -S - -t "$SESSION" > "$LASTRUN" 2>/dev/null || true
submit "/exit" 2>/dev/null || true

exit "$ok"
