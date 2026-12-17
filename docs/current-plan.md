# Current Plan Review

Date started: 2026-08-02
Status: [#27](https://github.com/Hong-yiii/pi_harness_setup/pull/27) published on three hosts. See [rollout evidence and remaining checks](history/2026-12-17-t3-rollout.md).

## Decided · repository-scoped GitHub access (17 December 2026)

Safety and orchestration: clarify native T3 versus CLI use in the shared
`pi/agent/AGENTS.md`. Keep authentication with the host; no new credential
store, permissions or extension. Publish as a managed asset after merge,
check the loaded guidance in a fresh session and use the existing
[backup and rollback procedure](operations/shared-harness-sync.md).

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

## Decided · optimize for verified completion, 17 December 2026

Supersedes the blanket feature-plus-test handoff from the trial below. Keep
small self-contained changes direct. Delegate independent substantial work in
parallel and isolate context-heavy investigation. Review evidence, not every
command twice. Compare Kimi and Codex on identical engineering assignments,
repeat ordinary-request controls, and check the final merged profile on each
host via [shared sync](operations/shared-harness-sync.md). Publish only reviewed
assets; preserve active work and retain per-host rollback backups. No change
to providers, authority, package versions or concurrency.

## Earlier decision · delegation-first parent trial, 17 December 2026

Next reviewed batch: Astra plans, routes and verifies nontrivial work. Assign
execution and validation together. Keep trivial work direct, respect explicit
limits, and reassess long runs rather than imposing a turn cap. Align the
five prompts, diagnosis, role declarations and T3 handoffs. Accept a display
label without relaxing child authority. Keep Pi and T3 as the existing owners;
no new scheduler, packages, permissions or model changes.

See the [local trial against Codex](history/2026-12-17-delegation-trial.md)
for guard controls, parent prompt delivery and ordinary requests. Separate task
correctness from launch and completion evidence. Linked Pi completion remains
**Untested** for the candidate. A launch receipt alone must not count.
Publish only after review using
[shared sync](operations/shared-harness-sync.md); retain per-host backups and
roll back the managed files together. No live apply in this batch.

## Decided · session lessons, 17 December 2026

Next batch: guidance only. Use the [rollout](history/2026-12-17-t3-rollout.md)
and [phone checks](guides/mobile-access.md) to clarify worktree identity and
what counts as live evidence in `t3-orchestration` and `prove-outcome`.
Keep session reviews explicit in `correct-pattern`. Clarify closeout, safe
worktree retirement and the teaching style of this repo's README. No new
permissions, hooks, skills or package changes. Check publication in a disposable
home and verify manual versus automatic skill loading. Use [shared sync](operations/shared-harness-sync.md)
for later publication and rollback; live behavior is **Untested**.

## Decided · native fan-out and T3 orchestration cutover

[ADR 0018](decisions/0018-t3-orchestration.md) replaces the foreground-only
and Codex-specialist restrictions below. Pi owns local Kimi leaves and
isolated writers. T3 owns full sessions and per-environment provider choice.
Full Access on trusted threads and links is an operator decision, not an
installer action or a sandbox.

The Mac, temporary Lightsail development host and homelab passed publication
and native synthetic tests. Six directed links passed identity and access
checks. Mac-originated Codex tasks returned from both Linux hosts. The
[live follow-up](history/2026-12-17-live-evals.md) covers all five Kimi roles,
combined patch replay and a Linux-origin nested chain. Browser interaction
passed on all three hosts, native app control on Mac, and human takeover
and return of browser control on the homelab. Automatic delivery of nested
results remains unresolved. The [Mac-origin nested check](operations/shared-harness-sync.md#nested-delegation-check)
and moving an idle thread between machines remain **Untested**.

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

At this earlier review, linked delegation and handoff were untested.
See the [current status](history/2026-12-17-t3-rollout.md). A client connection does not establish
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
