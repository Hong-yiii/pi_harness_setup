# Live harness checks · 17 December 2026 (SGT)

Follow-up to the [three-host rollout](2026-12-17-t3-rollout.md). The homelab
started clean at [`7c1b6ec`](https://github.com/Hong-yiii/pi_harness_setup/commit/7c1b6ec51e489e47d55ef6b3d4f6087ec22a546c)
with Node 24.20.0 and Pi 1.10.0. At that revision `pi/`, `scripts/`, `skills/`
and `tests/` matched the deployed `2b333ca`. No new publication.

## Computer use

**Closeout:** The owner accepted the homelab takeover and return of control
as sufficient for shared browser use. No repeat on the temporary development
host is required. This is distinct from sharing a tab between agent threads.

The cross-thread test needs **the same tab**, not another visit to the same URL.
Create a blank incognito T3 tab, add a disposable Settings form and a random
build ID in the page, then give a Codex child only the tab ID. Compare its
read-only button and build text with the original snapshot. Close the test tab.
For desktop control, verify a reversible action in a native Mac dialog and
check the restored window. A browser result cannot satisfy that check.

After the Mac reconnected, both original runs were confirmed interrupted.
The original parent had read `Review sample` and `Build 4a9b3706`, but the
child returned no snapshot. The native tool rejected `osascript` as an app
target. Its dialog expired; cleanup of that first tab wasn't verified.

| Target | T3 browser retry | Native Codex desktop check |
| --- | --- | --- |
| Mac | **Interaction passed.** Clicking `Settings` changed `Closed` to `Settings opened`. `Build 8002433` matched before and after. The new incognito tab was closed. | **Click and key passed.** `cua_repl` read `All Clear` and `Equals`. App-scoped clicks opened About Calculator, showing Version 12.0 (225). Escape restored the original scientific window and display `0`. No calculations or settings changed. |
| Homelab | **Interaction passed after setup.** `Review sample` changed `Closed` to `Review opened` with `Build 19bf361b` unchanged. `html_preview` produced readable output at 390 and 728 px without console errors. | No native tool or graphical session. |
| Linux development host (temporary cloud guest) | **Interaction passed after setup.** A delegated click changed `Closed` to `Review opened` with `Build 22dbc1c5` unchanged. Both snapshots showed no network requests or console entries. Tab closure verified. `html_preview` passed at 390 and 728 px. | No native tool or graphical session. |

**A tab ID doesn't transfer access.** The Mac and homelab Codex readers both
received the exact parent tab ID but no expected text. Both got `tabId: null`.
The Mac reader stopped there. On the homelab, `preview_snapshot` also returned
“not found” while the owner could read the same random marker before and after.
T3 0.1.16's preview broker checks the calling thread when matching live tabs.
Keep existing-session checks in that thread. For independent work, let the
specialist open its own tab: a homelab Codex delegate did so, clicked the same
button and verified the same state change on its own `Build ab48cf1a`. Both
homelab tabs were closed and absence verified.

**Linux setup.** Both accounts lacked an X11 or Wayland socket and a native
Codex desktop tool. A headless browser needs neither. On the homelab, the
initial sandbox refusal cleared after the authorized `t3 browser setup`
installed and loaded the stock Chrome AppArmor profile. No package install or
service restart was needed. The profile grants `userns` by executable path
pattern, not by hash or account.

The development guest initially lacked nine libraries, including ATK, GBM and
ALSA. The public admin connection timed out; the documented private route to
the same guest worked. The administrator ran the official setup from verified,
root-owned staging. It added 28 packages including font support, with zero
upgrades or removals. The normal-user check found no missing libraries. The
T3, Chrome and AppArmor profile hashes matched the homelab. Both hosts kept
the global user namespace restriction enabled, with no T3 restart. See the
[setup and verification steps](../guides/pi-harness-workflow-manual.md#research-and-ui-specialists).

**Human takeover is a separate check.** The installed T3 0.1.16 client offers
**Take control** and **Release control** to an authorized viewer. Its server
increments the control generation on ownership changes and still allows
read-only snapshots. In a disposable homelab tab, two agent clicks on the
[handoff drill](../guides/pi-harness-workflow-manual.md#no-login-handoff-drill)
changed the page as expected with the same marker, no network requests and
no console errors. The generation stayed at zero. This negative control is
**not** a human handoff.

In a fresh homelab tab the owner confirmed taking control. On return, the
same tab reported `owner: agent`, `ownedByCaller: true` and a control
generation of 4, up from 0. That confirms control returned to the original
agent. It doesn't distinguish explicit release from disconnect. The practice
page was blank on return, so the agent stopped rather than recreate the
marker or click an unrelated page. The final same-page click and a real
sign-in remain unverified. The test tab was no longer present at closeout.

The [phone checks](../guides/mobile-access.md#phone-acceptance--untested) still
need the owner to observe the active route, reconnect, fallback, notification
and approval. No thread was moved and no unattended recovery was tested.

## Live roles and patch replay

One native async chain completed **seven Kimi K3.1 Pro / Pi medium runs**
on the homelab. The five readers were `attested`; the two workers were
`checked`, including both independent `no-staged-files` checks. All seven
returned zero exit codes and reported worktree cleanup complete.

- The scouts located the [declaration filter](../../scripts/apply-pi-setup.mjs#L92-L110)
  and [unrelated package assertion](../../tests/apply-pi-setup.test.mjs#L395-L433).
  That example preserves a string declaration, not every possible object form.
- The researcher used Exa and fetched [npm’s `files` documentation](https://docs.npmjs.com/cli/v12/configuring-npm/package-json/#files).
  A separate local T3 Codex task used native search for [Node 24 file URLs](https://nodejs.org/docs/latest-v24.x/api/fs.html#fsreadfilesyncpath-options)
  and [`ENOENT`](https://nodejs.org/download/release/v24.20.0/docs/api/errors.html#common-system-errors).
- The planner and reviewer correctly distinguished a successful pack from a
  working command. The [parcel test](../../tests/parcel.test.mjs) observed the
  missing `label.txt` and the corrected archive printing `Parcel 42`.
- The scout runs overlapped for about 139 seconds and the workers for about
  40 seconds, calculated from the earlier finish minus the later start in the
  child metadata. These are run intervals, not simultaneous inference times.
  Each worker added one file in its own worktree. The parent inspected both
  saved patches, ran `git apply --check` and applied **both together** to a
  fresh `git archive` of `7c1b6ec`. Byte comparisons passed for `left.txt`
  (`left` + LF) and `right.txt` (`right` + LF). Concatenated in that order,
  SHA-256 was `e1722f3dcd04fc367b1c3e25ad6edf4d1183ec4fd2be697cad608588b19f275a`.
  All 86 tests passed again there. The temporary copy was removed; the source
  was clean before writing this record.

## Linked delegation

The homelab reached Pi/Astra on the development host. In the reverse
direction, a Codex child found `pi-subagents@0.90.0` in the pinned
[`2b333ca` profile](https://github.com/Hong-yiii/pi_harness_setup/blob/2b333ca/pi/package-profiles/lean-default.json),
not by assuming the active checkout matched. The development host could
not reach the Mac. The [original Mac-origin nested test](../operations/shared-harness-sync.md#nested-delegation-check)
remains **Untested**.

For the Linux-origin variant, the linked project was a clean, README-only
fixture at `6a22737`. It had no test suite. The control checked the Git common
directory, commit, status, tracked filename and README bytes. Earlier attempts
stopped on `tee /dev/stderr`, a rejected top-level `label`, and a preflight
that also checked the full directory listing. T3 separately rejected explicit
linked `isolation: "worktree"` before dispatch. No guard was disabled.

Pi accepted `async`, `worktree` and `chain` with two parallel steps. T3
returned `completed` and `hasPendingChildRuns: false` with a chain ID and
**no leaf results**. Automatic delivery to the originating thread did not
pass. A separate read of the original workflow artifacts, without relaunch,
verified **4/4 completed** on Kimi K3.1 Pro / Pi medium:

- Both attested scouts identified `README.md`, matching `git ls-files`.
  Their workflow intervals overlapped by 50.640 s. Both checked workers
  overlapped by 32.680 s. Total elapsed time was 149.110 s.
- All four exited 0 and reported worktree cleanup. Both saved patches passed
  `git apply --check` individually and together on the development host. In a
  disposable archive of the exact fixture, both files matched the expected
  bytes and the README was unchanged. The source remained clean. Replaying
  the returned diffs on the homelab produced the same combined SHA-256 as
  the local pair above.

**Why a launch can look finished.** In a disposable Pi RPC control, a copy of
[the synthetic provider](../../tests/fixtures/synthetic-provider.js) omitted its
print-mode wait, delayed the two scouts by 1.8 s and launched one parallel
chain step. After the first `agent_settled`, `get_state` returned
`isStreaming: false`, `isCompacting: false`, `pendingMessageCount: 0` and there
were no finished child metadata files. Keeping RPC open without a second prompt
produced `subagent-notify` on a new turn, a second settlement and **two attested
scouts**. EOF then gave exit 0. T3 0.1.16's Pi adapter probes `get_state` on
settlement; its pending-run check counts T3 runs. The first idle state cannot
prove Pi's internal work is finished. This isolates the timing gap, not a fix
for cross-host delivery. Require the leaf results before reporting success.

## Regression and process checks

[Workflow syntax checks](../../.github/workflows/cmux-harness-tests.yml) passed.
The suite passed **86/86** at the starting revision and **87/87** with the
[new launch-shape control](../../tests/daily.test.mjs#L146-L160), with no skips
or cancellations. At closeout the merge check caught a stale expectation:
[PR #32](https://github.com/Hong-yiii/pi_harness_setup/pull/32) now permits a
launch-level display label. The revised test rejects a label on the final
parallel leaf before any preflight and still checks all four valid leaves.
The earlier live rejection describes the deployed version at the time.
The revised suite passed **88/88** on a disposable integration tree with
`main` at `b0add04`; this did not merge or publish either profile.

At the starting revision, disk drift was clean, the loader passed 22 schema checks
and the scripted child checks passed, including rejection of a near-match
model and a staged worker index.
These commands do not test desktop control or authenticate Kimi:

```sh
node --test --test-concurrency=2 --test-timeout=20000 tests/*.test.mjs tests/cmux/*.test.mjs
node scripts/apply-pi-setup.mjs --check
agent="$HOME/.pi/agent"
deps="$agent/npm/node_modules"
PI_OFFLINE=1 node scripts/check-pi-host-peers.mjs "$(command -v pi)" "$deps" "$agent"
node scripts/check-pi-children.mjs "$deps"
```

The [earlier CLI exit problem](2026-12-16-portable-pi-acceptance.md) reproduced.
In separate temporary homes, Pi ran the [offline provider](../../tests/fixtures/synthetic-provider.js)
with no child roles and either no ambient extensions or only Lens 3.8.74.
All four single-turn probes returned `done` and emitted `agent_settled`.

| Probe | No ambient extensions | Lens only |
| --- | --- | --- |
| `--mode json -p` | Exit 0 in 0.75 s | **Failed to exit** by 30 s; the test terminated it |
| `--mode rpc`, close stdin after settlement | Exit 0 in 0.05 s after EOF | Exit 0 in 0.10 s after EOF |

A two-turn RPC probe initially indexed an empty reply. Repeating it with
error handling showed the fixture itself reading `isError` on a missing
tool result: `ROLES=""` splits into one empty role. In a **temporary copy**,
adding `.filter(Boolean)` to that split produced two `done` replies and two
settled events in both profiles. Both exited 0 after EOF (0.05 s without
Lens, 0.12 s with it). The checked-in provider was unchanged.

### Lens JSON exit diagnosis

After settlement, a Node `async_hooks` trace showed one referenced `MessagePort`
from `getSnapshotPersistWorker` in Lens 3.8.74. The worker called `unref()`
**before** attaching the `message` listener. A Node 24.20.0 control counted
0 referenced ports after `unref()`, 1 after attaching the listener and 0 after
another `unref()`. In a disposable Lens copy, moving `worker.unref()` just after
that listener made the offline JSON probe exit 0 in 8 s.

For one-shot runs on this pin, the existing per-process switch avoids the worker:

```sh
PI_LENS_SNAPSHOT_PERSIST_SYNC=1 pi --mode json -p 'Your prompt'
```

With the same offline provider, the default timed out again at 15 s. Two fresh
homes with the switch exited 0 in 7 and 8 s. All three and the temporary code
correction returned `done`, settled and produced a readable gzipped JSON project
snapshot. The workaround trades background persistence for synchronous writes.
No installed package, shared profile or T3 runtime was patched. This does not
test full T3 shutdown.
