# Current Plan Review

Date started: 2026-08-02
Status: T3-first changes merged in [#25](https://github.com/Hong-yiii/pi_harness_setup/pull/25). Source sync, Pi publication and end-to-end acceptance are separate. See [post-merge observations](history/2026-12-16-portable-pi-acceptance.md#post-merge-observations).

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

## Decided · native fan-out and T3 orchestration cutover

Approved for the next build: replace the foreground-only / Codex-specialist
policy below. Pi owns local Kimi leaves (including native async batches and
isolated writers); T3 owns full sessions, same-host and linked delegation.
Keep per-environment provider discovery. Publish the parent skill, prompts,
model/role checks and tests together. No compatibility switch or new runner.

Use a disposable home to check discovery, child authority, parallel execution,
patch integration and failed launches. After merge follow [shared sync](operations/shared-harness-sync.md)
on each host. Full Access for trusted Mac, x1-dev and homelab threads and links
is a separate operator cutover, not a sandbox or an installer action. Test
both directions and a delegated Pi fan-out before claiming deployment. Live
linked work: **Untested**. Revoke trial links and restore the preceding managed
release if needed. See [ADR 0018](decisions/0018-t3-orchestration.md).

## Prior review — environment and installer defaults

Decided for the preceding build, not live publication. Keep the browser service, cmux
trial, original package profile and dynamic workflow settings as historical
material only. Retain Open TUI for terminal status and `piwt` for standalone
worktrees. No changes to running services, listener settings or credentials.

**Decided · delegation.** Bind the [Pi provider check](../pi/agent/extensions/daily/policy.mjs)
to the environment as well as the provider. In a local synthetic check at
`e45e28b`, a request before discovery was blocked. After discovery on A,
Pi accepted the same provider ID for both A and B. No task was sent to T3;
this does not demonstrate access to B. Correlate Pi's `tool_call` input with
`tool_execution_end` by call ID. Omitted environment means local. Test a
matching target, a different target with the same provider ID, failed
discovery and interleaved results in [daily tests](../tests/daily.test.mjs).
Keep T3 permissions authoritative. Roll back via the prior managed extension.

**Decided · terminal setup.** Remove tmux from both onboarding paths and
retire the template, version checks, sudo install and config management.
Keep historical cmux records. Check bootstrap syntax and reject obsolete
arguments before installation. Preserve any symlinked template locally
before updating a checkout. Live Ubuntu installation is Untested.

**Decided · packages.** Move `pi-observability` into the existing managed
exclusions. Stop installing it and retire active or disabled npm declarations
from user settings. No uninstall or state cleanup. Test fresh and existing
accounts, backup, repeat apply and exclusion checks. Use [shared sync](operations/shared-harness-sync.md)
for publication and rollback; restore previous settings and matching npm
snapshot if needed. Verify `/obs` stays absent on each host.

## T3-first daily harness — 16 December 2026

Decided for this build. T3 owns the thread, specialist access and inline
delivery. Pi owns ordinary work and bounded Kimi delegation. One writer per
checkout. Keep Pi 1.10.0, the Astra fresh default, interactive preferences,
Lens and unrelated pins. Review the 0.90.0 subagent skill/trust boundary and
require isolated 0.48.0 web contract and compatibility tests before promotion.
Codex native search can fill a distinct evidence gap. Reject provider
fallbacks, connector discovery and a second orchestrator.

The cmux workflow is deprecated. Keep its runbooks and evidence, but retire
managed terminal/browser routing and hooks from discovery with recoverable
backups. No service or listener changes. [Phone access](guides/mobile-access.md)
uses Tailscale HTTPS, with T3 Connect reserved for backup and push.

[Linked-machine delegation and thread handoff](guides/pi-harness-workflow-manual.md#delegation-between-machines)
are **Untested** on the reference hosts. A client connection does not establish
agent permissions. Verify the target and returned evidence separately from
phone routing, notification delivery and reconnect behavior.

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

See [ADR 0018](decisions/0018-t3-orchestration.md) for current delegation,
[ADR 0017](decisions/0017-t3-daily.md) for the base profile,
[package evidence](operations/initialize-packages.md) for the released
contracts and [shared sync](operations/shared-harness-sync.md) for installation
and recovery. The [prior plan](https://github.com/Hong-yiii/pi_harness_setup/blob/c37fcd2/docs/current-plan.md)
retains earlier trials and deferred proposals. Re-review them before adoption.
