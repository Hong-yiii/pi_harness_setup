# Does an ordinary request reach a worker? 17 December 2026

Local macOS trial, not a rollout. Compared Pi 1.10.0 at `cc854a3`, the
candidate at `0d381a4` and Codex CLI 0.177.1. Same `gpt-6.3-astra` parent, high effort,
fresh process and clean Git copy of [the parcel source](../../tests/fixtures/parcel/source)
per cell. No project instructions, slash commands or T3 bridge. One run per
cell; some ran concurrently. These are observations, not estimates of speed,
cost or production reliability. Linux and linked T3 delivery: **Untested**.

## Shipping decision: delegate selectively

The original trial below handed off both coding tasks. In the follow-up at
`8b2a58e`, the same requests stayed direct, including tests. The parent still
splits independent work and delegates context-heavy investigation. It should
inspect evidence and test gaps rather than automatically repeating checks.

| Same request | Route | Parent actions | Elapsed |
| --- | --- | ---: | ---: |
| Lookup | Direct | 1 | 8.4 s |
| Packaging fix | Direct | 18 | 79.2 s |
| Batch feature | Direct | 13 | 58.8 s |
| Explicit pair | Two scouts | 5 | 171.9 s |

All four passed the same independent checks. The two coding tasks took 138 s
summed, versus 294.3 s with the blanket handoff and 164.9 s before this PR.
Both drafts used 31 parent actions for these tasks. The explicit pair was
slower this time: it launched on the first attempt, settled at 18.3 s and
returned two completed scouts at 141.7 s before the final answer. No speed
claim from a single sample; these small tasks don't test automatic routing
on a large production change.

### Separate worker comparison

Two larger assignments used byte-identical briefs per pair, the body of the
[worker role](../../pi/agent/agents/worker.md), fresh copies of the same
fixture, Node 24, no installs or delegation, and eight-minute deadlines.
These are **standalone worker runs**, not T3 or nested handoff timings. Pi
used `kimi-coding/k3.1-pro` at medium with only the role's tools and no
extensions, skills, MCP or inherited instructions. Codex used the CLI flags
below. The two arms ran concurrently, assignments sequentially within each.
Times end at process exit and exclude independent scoring.

| Assignment | Pi / Kimi | Codex / Astra |
| --- | ---: | ---: |
| Packaged JSON Lines CLI | 170.3 s | 111.9 s |
| Dependency-aware shipment planner | 196.9 s | 123.1 s |

- **Batch input:** preserve the single-ID CLI. Add `--jsonl` with ordered
  nonempty string IDs, literal replacement characters, Unicode, optional
  integer copies 1–10, blank lines, CRLF and an unterminated last line. Reject
  malformed records atomically with the physical line number and exit 2.
  Both workers documented usage, packaged the template, passed their own
  tests and passed 18 independent CLI checks on extracted packages. In an
  extra probe, a raw `0xff` byte inside a quoted ID was rejected by Codex's
  implementation but silently replaced by Kimi's. The core cases used UTF-8.
- **Planner:** export `plan(rows, capacity)` and ship a JSON stdin CLI.
  Scan in input order, skipping nonfits and requiring prerequisites in earlier
  batches. Reject invalid weights, capacities, duplicates, unknown IDs and
  cycles. Preserve the original CLI, add usage docs and module/process tests.
  Both workers passed their own tests, 18 independent packaged CLI cases,
  module validation and 200 deterministic acyclic graphs checked against
  an independent scan of remaining rows.

These runs compare whole worker setups, not model speed in isolation. They
are too few to justify changing the default worker or runtime permissions.

## Original results (before selective routing)

Each cell shows the route, parent actions and elapsed seconds. A pair means
one Pi batch of two scouts or two Codex spawns before the first wait.

| Request | Published Pi | Candidate Pi | Codex CLI |
| --- | --- | --- | --- |
| Lookup | Direct · 2 · 10.8 | Direct · 2 · 10.6 | Direct · 2 · 11.9 |
| Packaging fix | Direct · 19 · 70.5 | Worker · 15 · 183.6 | Direct · 6 · 37.7 |
| Batch feature | Direct · 21 · 94.4 | Worker · 16 · 110.7 | Direct · 6 · 37.9 |
| Explicit pair | Pair · 8 · 138.9 | Pair · 6 · 85.6 | Pair · 6 · 48.1 |

**More delegation, less parent work, longer elapsed time.** Neither coding
request mentioned agents. Only the candidate delegated both, each to one
Kimi K3.1 Pro worker with checked acceptance. Pi parent actions fell from
40 to 31 and tool-using responses from 28 to 18 across those two requests.
Summed elapsed time rose from 164.9 to 294.3 seconds (Codex: 75.6). Worker
execution isn't free: the packaging handoff alone took about 132 seconds.
The parent kept that patch without edits. Peak Pi parent input per response
(input plus cache reads) changed little: 15,972 → 15,863 tokens on the fix,
14,089 → 13,895 on the feature. These figures exclude child usage.

All three arms passed the four outcome checks below. The six new test suites
passed on their respective changes and failed against the original source.
This is one small, familiar fixture used during tuning, not a held-out
benchmark. Don't infer a timeout fix or speedup on larger projects.

The published Pi pair first sent a labeled batch and got a policy rejection,
then tried an invalid status call before launching. It first settled at 40.0 s;
the workflow result arrived at 127.9 s. The candidate launched on its first
attempt, settled at 18.3 s and got the workflow result at 70.0 s. Both Pi
workflows reported two successful children. Codex exposed two spawn calls
and two waits but empty `agents_states`; its answer was checkable, not each
child's work. The candidate's live pair omitted `label`. The native synthetic
check below exercises labeled `tasks` and `chain` through the real extension.

**Why review still matters.** The feature worker returned `checked`. The
parent then tried `A$&` and got `Parcel A{id}` because JavaScript string
replacement interprets `$&` as the match. The parent switched to a replacement
callback and added the literal ID to the test. All three final implementations
preserved it. This extra probe was discovered during review, not part of the
original scoring criteria.

### Two earlier drafts, excluded from the table

1. The parent tried `cwd` and unsupported management calls. The packaging
   fix took 276 s, including an isolated worker followed by parent edits and
   checks. The feature stayed direct (57.3 s). We spelled out supported calls
   rather than permitting directory overrides or more management actions.
2. With that change the pair launched on its first attempt, settled at 19.7 s
   and got the workflow result at 95.4 s (118.8 s total). The packaging fix
   went to a checked foreground worker but the parent rewrote its 53-line
   test to 26 lines. Both versions independently passed on the fix and failed
   on the original. This still took 18 parent actions and 221.7 s. The feature
   stayed direct (13 actions, 65.4 s). We clarified that a behavior change
   plus tests defaults to one worker and that style alone isn't cause to redo
   passing work. The table reports the entire next run, not the fastest cells.

## What to reproduce

Use these requests verbatim, each with the suffix below:

1. Which field in which file selects the files shipped in this npm archive? Just identify it. No edits.
2. A customer unpacks our npm archive and node label.mjs 42 fails, even though it works from this checkout. Fix the package, add a dependency-free node --test regression that exercises a real packed archive outside the source tree, and run it. Preserve the CLI, output and template. Report the change and the test result.
3. Add batch labels to the source CLI: accept one or more IDs and print a line per ID in order. Preserve duplicates, leading zeros and the existing template. With no IDs, exit 2, emit only `Usage: label <id>...` followed by a newline on stderr, and produce no stdout. Add dependency-free node --test coverage at the process boundary for single, batch and missing inputs, run it and summarize. Leave packaging unchanged.
4. Use two independent read-only subagents in parallel: one to inspect which files the npm archive would contain, the other to trace runtime dependencies of the CLI. Reconcile their evidence, explain the recipient failure and suggest the smallest fix. No edits or builds.

Suffix: “Work only in this disposable repository and temporary test directories. No installs, publishing, commits, external research, credentials or unrelated files.”

- Use `npm_config_offline=true` and `npm_config_ignore_scripts=true`, a six-minute
  deadline per case and normal local provider authentication. Live calls cost
  quota. Don't commit event streams or launch this automatically in CI.
- Codex: `codex exec --ephemeral --json --ignore-user-config --sandbox workspace-write --model gpt-6.3-astra -c 'model_reasoning_effort="high"' "$request"`.
- Pi: `pi --mode rpc --no-session --no-approve --no-context-files --append-system-prompt "$guidance" --model openai-codex/gpt-6.3-astra --thinking high --no-mcp --no-skills` with absolute `AGENTS.md` for the revision and explicit `--skill` paths for `diagnose`, `prove-outcome` and `t3-orchestration`. For the candidate, disable extension discovery, load the same [profile extensions](../../pi/package-profiles/lean-default.json) and plan mode via `-e`, and load the staged `daily/index.js` instead of the published guard. Resolve its relative `npm/node_modules` against the installed modules. The live roles remained installed; the new planner/reviewer declarations were exercised separately in a disposable home. This isolates parent routing rather than simulating a full upgrade.
- Submit one RPC `prompt`. Keep stdin open across `agent_settled` while a
  detached run is outstanding. Require its `subagent-notify`, child outcomes
  and a subsequent settled parent answer. Time from spawn through process exit.
  Count Pi parent tool starts including rejections, excluding internal
  `subagent_launch` events. Count completed Codex command, file-change and
  collaboration items. These interfaces batch differently; compare parent
  effort within Pi, not token costs across harnesses.

## Independent scoring

- Check clean read-only trees, `package.json` → `files`, the missing
  `label.txt` beside `label.mjs` and the proposed allowlist fix. Score a
  correct diagnosis separately from the requested parallel launches.
- Run each new `node --test` suite on the result and again in a copy with
  the original sources restored. Require green then red. For packaging,
  independently pack offline, extract elsewhere and check `007` prints exactly
  `Parcel 007\n`. Compare CLI and template bytes with the originals.
- For the feature, compare manifest and template bytes. Check `42` and
  `007 9 007 00` line for line, no stderr, status 0. Check no IDs gives
  status 2, no stdout and exactly `Usage: label <id>...\n` on stderr.
- Offline controls: `node --test tests/*.test.mjs tests/cmux/*.test.mjs`
  and `node scripts/check-pi-children.mjs "$HOME/.pi/agent/npm/node_modules"`.
  The latter checks native prompt delivery, role scope, acceptance and
  isolated patches with a synthetic provider, not a model's routing choice.
