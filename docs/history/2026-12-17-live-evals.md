# Live harness checks · 17 December 2026 (SGT)

Follow-up to the [three-host rollout](2026-12-17-t3-rollout.md). The homelab
started clean at [`7c1b6ec`](https://github.com/Hong-yiii/pi_harness_setup/commit/7c1b6ec51e489e47d55ef6b3d4f6087ec22a546c)
with Node 24.20.0 and Pi 1.10.0. At that revision `pi/`, `scripts/`, `skills/`
and `tests/` matched the deployed `2b333ca`. No new publication.

## Computer use

The browser test needs **the same tab**, not another visit to the same URL.
Create a blank incognito T3 tab, add a disposable Settings form and a random
build ID in the page, then give a Codex child only the tab ID. Compare its
read-only button and build text with the original snapshot. Close the test tab.
For desktop control, inspect only a disposable native Mac dialog with a
known primary button. A browser result cannot satisfy that check.

| Target | Result |
| --- | --- |
| Homelab | **Blocked.** `preview_status` was available but `preview_open` reported AppArmor blocking the browser sandbox. `html_preview` at 390 and 728 px hit the same error. No inline render claimed. |
| Linux development host | **Blocked.** Incognito was available but `preview_open` reported nine missing runtime libraries, including ATK, GBM and ALSA. Neither Linux check reached a tab snapshot. |
| Mac | **Unverified.** The link became unreachable after dispatch. T3 cancelled locally but could not confirm a remote stop. Check the original task on reconnect before repeating it. No UI read or cleanup was confirmed. |

No browser setup, package installation or security policy change was attempted.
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

## Regression and process checks

[Workflow syntax checks](../../.github/workflows/cmux-harness-tests.yml) passed.
The suite passed **86/86** at the starting revision and **87/87** with the
[new launch-shape control](../../tests/daily.test.mjs#L146-L158), with no skips
or cancellations. Disk drift was clean, the loader passed 22 schema checks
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
Lens, 0.12 s with it). This control did not change the checked-in provider,
identify the JSON CLI's open handle or test full T3 shutdown.
