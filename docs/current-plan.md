# Current Plan Review

Date started: 2026-08-02
Status: T3-first candidate tested and published on selected accounts, 16 December 2026. Phone and remaining host acceptance are open.

## Purpose

This is the gate between research and implementation.

Use this document to accumulate the current shape of the Pi harness, unresolved ideas, and candidate build batches. When enough ideas have converged, update this review, mark a build batch as ready, and only then implement the batch.

The goal is to avoid installing or wiring one package at a time just because it looks interesting. The harness should change in reviewed, reproducible batches.

## Review Rule

Before any meaningful build/configuration pass:

1. Add the proposed change to this document.
2. Classify it as `Decided`, `Leaning`, `Trial`, `Open`, or `Rejected`.
3. Identify the affected surface: web/search, code exploration, read/edit, plan mode, worktrees, subagents, orchestration, observability, remote/mobile, UI, or safety.
4. Check that the change does not introduce a second owner for the same high-authority surface.
5. Add install, rollback, smoke test, and trust notes if the change touches Pi packages or remote access.
6. Move the change into the next build batch only after review.

## T3-first daily harness — 16 December 2026

Decided for this build. T3 owns the thread, specialist access and inline
delivery. Pi owns ordinary work and bounded Kimi delegation. One writer per
checkout. Keep Pi 1.10.0, the Astra fresh default, interactive preferences,
Lens and unrelated pins. Review the 0.90.0 subagent skill/trust boundary and
require isolated 0.48.0 web contract and compatibility tests before promotion.
Codex native search can fill a distinct evidence gap. Reject provider
fallbacks, connector discovery and a second orchestrator.

Retire managed terminal/browser routing and hooks from discovery with
recoverable backups. No service changes. Phone access uses Tailscale HTTPS,
with T3 Connect explicitly reserved for backup/push. No listener changes.

Validate in a disposable HOME with scripts disabled, offline native loading,
child scope and completion checks, search fixtures, repeat apply and drift
tests. Publish independently per account only after review. Preserve prior
runtime, packages and files for rollback. Credentials and receipts stay local.
See the [dated acceptance record](history/2026-12-16-portable-pi-acceptance.md) for observed provider, skill and UI behavior and the outstanding checks. Older build notes are historical.

## Portable evidence skills — 16 December 2026

Implemented in the candidate: `prove-outcome` is discoverable in the parent; `/skill:correct-pattern` is manual-only. Both use the shared profile and apply path. Diagnose ends with a local regression check. Project authority, child isolation, Ponytail lite, tools and package pins did not change in the skills update.

Verify discovery, explicit expansion, an unrelated project, bad and good
consumer observations, and repeat publication in a disposable home. For
rollback restore the prior managed settings and diagnose file, then move
only the new unchanged skill files out of discovery after checking for edits.

## Pre-merge review gate — subagent model selection and acceptance

Decided and tested in isolation after the [90d2293 release observations](history/2026-12-16-portable-pi-acceptance.md).
The guard now checks the running host's catalog, parent and scope on each
launch. The [native smoke](operations/shared-harness-sync.md) observed five
synthetic Kimi requests at Pi medium and blocked a near-match model. It
separates missing reports from a checked worker's clean and staged Git
controls. Tools, roles, permissions and pins stay unchanged. Live use of
this revision is Untested. Review before publishing the changed guard.

## Pre-merge review gate — publication paths

Decided for the installer and native loader: keep one managed Web Access file in
`~/.pi/agent`. Reject a conflicting launch environment rather than migrating
XDG or legacy files. At `0fe1b8f` the released extension registered an extra
tool under unpinned XDG, and the documented Ubuntu path missed Pi's chunks.
On macOS, the corrected native loader passed for both released CLI layouts
in a disposable XDG home pinned to the managed directory; without the pin it
stopped before loading extensions. This was not an Ubuntu installation or a
live T3 service test. Preview retired paths on first install. See
[shared sync](operations/shared-harness-sync.md#validate-and-apply).

## Validation and history

See [ADR 0017](decisions/0017-t3-daily.md) for the decision,
[package evidence](operations/initialize-packages.md) for the released
contracts and [shared sync](operations/shared-harness-sync.md) for installation
and recovery. The [prior plan](https://github.com/Hong-yiii/pi_harness_setup/blob/c37fcd2/docs/current-plan.md)
retains earlier trials and deferred proposals. Re-review them before adoption.
