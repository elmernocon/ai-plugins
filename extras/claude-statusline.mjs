#!/usr/bin/env node
// Claude Code statusline - two-line status bar
// Requires: Node.js
// Source: https://raw.githubusercontent.com/elmernocon/ai-plugins/main/extras/claude-statusline.mjs
//
// Install (steps an agent can follow):
//   1. Copy this file to ~/.claude/claude-statusline.mjs, or download it:
//        curl -fsSL <Source URL above> -o ~/.claude/claude-statusline.mjs
//   2. In ~/.claude/settings.json - create it as {} if missing - set the
//      top-level "statusLine" key, leaving all other keys untouched:
//        "statusLine": { "type": "command", "command": "node ~/.claude/claude-statusline.mjs" }
//   3. Smoke-test (should print the two-line statusline with empty values):
//        echo '{}' | node ~/.claude/claude-statusline.mjs
//   4. Start a new Claude Code session to see it live.
//
// Example output (ANSI color stripped):
//   👤 personal | 📁 ~/Developer/myproject | 🌿 feature/login* ↑2 | 🧠 mythos-9 max | 📝 +12 -3
//   ctx: ▓▓▓▓▓▓▓░░░ 69%  5h: ▓▓▓▓░░░░░░ 42% 🔄 2h15m  7d: ▓░░░░░░░░░ 10% 🔄 5d12h | 💰 $1337.69  ⏱️ 4m20s
//
// The 👤 config-dir segment reads CLAUDE_CONFIG_DIR: "default" for unset or ~/.claude,
// otherwise the basename with the ".claude" prefix stripped (.claude-personal → personal).
//
// Git state is cached in $TMPDIR for 5s, keyed by working directory, so a burst of
// statusline updates - or several panes open on one repo - costs a single `git status`.

import { spawnSync } from 'child_process';
import { createHash } from 'crypto';
import { readFileSync, writeFileSync, renameSync, statSync, unlinkSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

const NO_COLOR = !!process.env.NO_COLOR;
const c = code => (NO_COLOR ? '' : code);
const CYAN = c('\x1b[36m'), GREEN = c('\x1b[32m'), YELLOW = c('\x1b[33m'), RED = c('\x1b[31m'), DIM = c('\x1b[2m'), RESET = c('\x1b[0m');

const SEP = ` ${DIM}|${RESET} `;

const DEFAULT_BRANCH = /^(main|master)$/;   // shown yellow as a "you're on the trunk" nudge
const BAR_WARN = 60, BAR_CRIT = 80;         // percent thresholds for bar color (green→yellow→red)
const GIT_TIMEOUT_MS = 500;                 // keep the statusline snappy; drop git info if slower
const GIT_CACHE_TTL_MS = 5000;              // serve git state from cache within this window

function bar(pct, width = 10) {
    const clamped = Math.min(100, Math.max(0, pct));
    const filled = Math.floor(clamped / 100 * width);
    const color = pct >= BAR_CRIT ? RED : pct >= BAR_WARN ? YELLOW : GREEN;
    return `${color}${'▓'.repeat(filled)}${DIM}${'░'.repeat(width - filled)}${RESET} ${color}${pct}%${RESET}`;
}

function toEpochSecs(v) {
    return typeof v === 'string' ? Math.floor(new Date(v) / 1000) : v;
}

function countdown(epoch) {
    const target = toEpochSecs(epoch);
    if (!Number.isFinite(target)) return '';
    const diff = target - Math.floor(Date.now() / 1000);
    if (diff <= 0) return `${RED}now${RESET}`;
    const days = Math.floor(diff / 86400);
    const hrs  = Math.floor((diff % 86400) / 3600);
    const mins = Math.floor((diff % 3600) / 60);
    if (days > 0) return `${days}d${hrs}h`;
    if (hrs  > 0) return `${hrs}h${String(mins).padStart(2, '0')}m`;
    return `${mins}m`;
}

function rateLimitSegments(pct, reset, label) {
    if (pct == null) return [];
    const cd = reset != null ? countdown(reset) : '';
    return [
        `${label}: ${bar(Math.round(pct))}`,
        cd ? `🔄 ${DIM}${cd}${RESET}` : null,
    ].filter(Boolean);
}

// --- Git state, behind a short-lived on-disk cache ---
//
// `git status` walks the whole working tree, and the statusline reruns after every
// assistant message (debounced at 300ms). Uncached, that dominates our runtime.
//
// The cache is keyed on the working directory rather than the session_id the docs
// suggest. session_id is stable per session and unique across them, which keeps
// separate repos from reading each other's state - but it also means two panes open
// on the same repo each pay for their own `git status`. Keying on cwd gives the same
// isolation (different repo, different path) while letting concurrent sessions in one
// repo share a single result, which is the whole point when running a pane grid.
// Writes go through a temp file + rename so a reader never sees a half-written cache.

function gitCachePath(cwd) {
    const key = createHash('sha256').update(cwd).digest('hex').slice(0, 16);
    return join(tmpdir(), `statusline-git-${key}.json`);
}

function readGitCache(file) {
    try {
        if (Date.now() - statSync(file).mtimeMs > GIT_CACHE_TTL_MS) return null;
        return JSON.parse(readFileSync(file, 'utf8'));
    } catch { return null; }
}

function writeGitCache(file, data) {
    const tmp = `${file}.${process.pid}.tmp`;
    try {
        writeFileSync(tmp, JSON.stringify(data), { mode: 0o600 });
        renameSync(tmp, file);
    } catch {
        try { unlinkSync(tmp); } catch {}
    }
}

function runGit(cwd) {
    const state = { branch: '', detached: false, dirty: false, ahead: 0, behind: 0 };
    let result;
    try {
        result = spawnSync('git', ['--no-optional-locks', '-C', cwd, 'status', '--porcelain=v2', '-b'], {
            encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], timeout: GIT_TIMEOUT_MS
        });
    } catch { return null; }
    if (!result || result.status !== 0) return null;   // not a repo, or git timed out

    let oid = '';
    for (const line of result.stdout.split('\n')) {
        if (line.startsWith('# branch.head ')) {
            const head = line.slice(14).trim();
            if (head === '(detached)') state.detached = true; else state.branch = head;
        } else if (line.startsWith('# branch.oid ')) {
            oid = line.slice(13).trim().slice(0, 7);
        } else if (line.startsWith('# branch.ab ')) {
            const m = line.match(/\+(\d+)\s+-(\d+)/);
            if (m) { state.ahead = +m[1]; state.behind = +m[2]; }
        } else if (line && !line.startsWith('#')) {
            state.dirty = true;
        }
    }
    if (state.detached) state.branch = oid ? `@${oid}` : 'detached';
    return state;
}

// A failed lookup is cached as `null` too - otherwise every invocation in a
// non-repo directory pays full price for the same negative answer.
function gitState(cwd) {
    if (!cwd) return null;
    const file = gitCachePath(cwd);
    const cached = readGitCache(file);
    if (cached) return cached.state;
    const state = runGit(cwd);
    writeGitCache(file, { state });
    return state;
}

let raw = '';
process.stdin.on('data', c => raw += c);
process.stdin.on('end', () => {
    let d;
    try { d = JSON.parse(raw || '{}'); } catch { d = {}; }

    // Directory
    const cwd  = d.workspace?.current_dir || d.cwd || '';
    const home = process.env.USERPROFILE || process.env.HOME || '';
    const normPath = p => p.replace(/\\/g, '/');
    const cwdN  = normPath(cwd);
    const homeN = normPath(home);
    const underHome = homeN && (process.platform === 'win32'
        ? cwdN.toLowerCase().startsWith(homeN.toLowerCase())
        : cwdN.startsWith(homeN));
    const cwdDisplay = underHome ? '~' + cwdN.slice(homeN.length) : cwdN;

    // Git status - branch, dirty state, and upstream divergence in one call
    const { branch = '', detached = false, dirty = false, ahead = 0, behind = 0 } = gitState(cwd) ?? {};

    // Model + effort
    const modelId = (d.model?.id || '').replace(/^claude-/, '');
    const effort = d.effort?.level || '';

    // Config dir - "default" for unset or plain ~/.claude; otherwise strip the
    // ".claude" prefix and any leading non-alphanumeric char (.claude-personal → personal)
    const configDir = process.env.CLAUDE_CONFIG_DIR || '';
    const configBase = configDir ? normPath(configDir).replace(/\/+$/, '').split('/').pop() : '';
    const configName = (!configBase || configBase === '.claude')
        ? 'default'
        : configBase.replace(/^\.claude/, '').replace(/^[^a-zA-Z0-9]+/, '') || configBase;
    const configPart = `👤 ${DIM}${configName}${RESET}`;

    // Lines changed
    const added = d.cost?.total_lines_added;
    const removed = d.cost?.total_lines_removed;
    const linesPart = (added != null || removed != null)
        ? `📝 ${GREEN}+${added ?? 0}${RESET} ${RED}-${removed ?? 0}${RESET}`
        : null;

    // Cumulative session tokens - input dwarfs output in agentic sessions since
    // each turn re-sends the growing context as input
    const fmtTok = n => n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}k` : `${n}`;
    const inTok = d.context_window?.total_input_tokens;
    const outTok = d.context_window?.total_output_tokens;
    const tokenPart = (inTok != null || outTok != null)
        ? `🪙 ${DIM}▲${RESET}${CYAN}${fmtTok(inTok ?? 0)}${RESET} ${DIM}▼${RESET}${GREEN}${fmtTok(outTok ?? 0)}${RESET}`
        : null;

    // Context bar
    const ctxPct = d.context_window?.used_percentage != null
        ? Math.floor(d.context_window.used_percentage)
        : null;

    // 5h rate limit
    const fivePct = d.rate_limits?.five_hour?.used_percentage;
    const fiveReset = d.rate_limits?.five_hour?.resets_at;

    // 7d rate limit
    const sevenPct = d.rate_limits?.seven_day?.used_percentage;
    const sevenReset = d.rate_limits?.seven_day?.resets_at;

    // Cost + duration
    const cost = d.cost?.total_cost_usd;
    const ms = d.cost?.total_duration_ms ?? 0;
    const totalMins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);

    // Git segment - name + dirty marker + ahead/behind
    let gitPart = null;
    if (branch) {
        const branchColor = detached ? RED : DEFAULT_BRANCH.test(branch) ? YELLOW : GREEN;
        gitPart = `🌿 ${branchColor}${branch}${RESET}`;
        if (dirty) gitPart += `${YELLOW}*${RESET}`;
        if (ahead || behind) {
            const ab = `${ahead ? `↑${ahead}` : ''}${behind ? `↓${behind}` : ''}`;
            gitPart += ` ${DIM}${ab}${RESET}`;
        }
    }

    // --- Line 1 ---
    const line1 = [
        configPart,
        `📁 ${cwdDisplay}`,
        gitPart,
        (modelId || effort) ? `🧠 ${CYAN}${modelId}${RESET}${effort ? ` ${DIM}${effort}${RESET}` : ''}` : null,
        linesPart,
        tokenPart,
    ].filter(Boolean).join(SEP);

    // --- Line 2 ---
    const usageGroup = [
        ctxPct != null ? `ctx: ${bar(ctxPct)}` : null,
        ...rateLimitSegments(fivePct,  fiveReset,  '5h'),
        ...rateLimitSegments(sevenPct, sevenReset, '7d'),
    ].filter(Boolean).join('  ');

    const costGroup = [
        cost != null && typeof cost === 'number' ? `💰 ${YELLOW}$${cost.toFixed(2)}${RESET}` : null,
        d.cost?.total_duration_ms != null ? `⏱️ ${DIM}${totalMins}m${String(secs).padStart(2, '0')}s${RESET}` : null,
    ].filter(Boolean).join('  ');

    console.log(line1);
    process.stdout.write([usageGroup, costGroup].filter(Boolean).join(SEP) + '\n');
});
