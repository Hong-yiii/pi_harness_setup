# Current Plan Review

Date started: 2026-08-02
Status: Lean-default batch executed at user scope on 2026-08-03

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

## Official cmux skills and targeted SSH adapter — 2026-11-28

Status: Official assets published on Mac/x1-dev; live split test exposed a native layout boundary.
Affected surfaces: cmux skill ownership/discovery and remote workspace routing.
Replace the adapted browser document with the complete, unchanged upstream
`cmux`, `cmux-workspace` and `cmux-browser` bundles, pinned to installed Mac
revision `9d01f956c51cd895e10e7d56b6dd7b5f6fcce625`. Track provenance and file
hashes so upstream remains the content owner. Keep only the Linux cmux-tui
transport and browser-destination preference in a separate, narrow adapter.
The shared apply path publishes these assets; selectively publish to Mac and
x1-dev for this task without changing model choices or reloading sessions.
Verification used a new terminal in the existing x1-dev native SSH workspace and
a bounded Pi task. The task read the official workspace/core skills plus the
adapter, resolved its inherited caller, and added exactly one Linux pane. Mac
accessibility inspection still showed the original two-pane arrangement and the
new terminal as a tab. Later Linux inventory showed it flattened into the caller
pane. The existing preview is a local-only browser (no browser in the Linux tab
inventory); upstream's mixed-view guard preserves native geometry in that case.
The agent's success marker certified only its immediate Linux check, not the
Mac result. Record that limit in the adapter; do not claim the requested native
split passed. Pure remote workspace geometry remains untested.
Private pre-change files were retained; cleanup targeted only test resources. No socket access-policy,
owner, service, network or runtime changes belong to this batch. The 43 selected source
tests passed, with one platform test skipped; exact upstream hashes matched. Two idle
test terminals were removed by recorded IDs, with four pre-existing tabs and
all eleven sampled process/start identities preserved.

## Remote cmux workspace control guidance — 2026-11-28

Historical: superseded by the official skills and observed layout limit above.
Originally published selectively on x1-dev after the owner's report that remote Pi refuses layout control.
Affected surfaces are cmux instructions and skill discovery. The installed
remote helper exposes pane split/tab/focus operations already covered by the
native SSH resource model. Add the inherited-identity route to the cmux-browser
skill and a short global instruction pointer. Preserve socket authorization
and target identity checks. Publish only those two instruction files on x1-dev
with private backups, without reapplying settings or reloading sessions.
Verification covers installed CLI help, deployed-file checks and route consistency
with the existing artifact-delivery recipe. An actual split from the parent's
live inherited identity remains untested. The running agent can read the revised
skill directly without a resource reload.

## Official Pi 1.7.0 cutover — 2026-11-28

Status: Executed and verified on Mac, homelab and all three X1 work VMs.
Official upstream v1.7.0 is a non-prerelease GitHub release and npm latest.
Affected surfaces are runtime and exact-version extension compatibility.
Stage official npm 1.7.0 with lifecycle scripts disabled in a new versioned
prefix, rehearse native resource/schema/TUI loading in account-local copies,
then preserve the old runtime and atomically select the new launcher.
Keep current main/subagent model choices, credentials and active sessions.
Use the existing compatibility repair and rebind bundled plan mode with
private recovery records. Verify native GPT-6.2 Astra metadata and supported
reasoning offline. Interactive inference and resumed-session behavior are
separate from loader checks. Retain previous runtime and compatibility files
for deliberate rollback after checking for later edits.

## Native Sol 6.2 Thinking Levels — 2026-11-18

Status: Executed — corrected Pi thinking metadata on all three hosts; PR #23
updated with native-catalog removal instead of extending the workaround. A fresh authenticated Pi catalog now contains native
Sol 6.2, including xhigh/max; Pi's stable runtime is still 1.5.2. Prefer removing
the temporary override to maintaining a second hand-written effort map.

Affected surfaces: model metadata and selection UI. Verify native resolution,
exact request effort and synthetic inference/tool behavior without the override
on each host/provider before removal. Back up and remove only the two temporary
Sol entries from live catalogs and shared source, preserving Kimi/private models,
parent/child defaults, Codex settings and active sessions. Keep existing immutable
release receipts; record new removal receipts. Verify persistent refreshed catalog
resolution, native thinking picker/cycling and no-op removal. If any host lacks
native support, stop its removal rather than leave its default unresolved.
Rollback restores only the removed metadata after checking for later edits.
No binary upgrade, package/vendor patch or forced session reload is authorized.
The earlier two-choice UI symptom was not directly reproduced: the native picker
has no two-item cap, while running sessions retain their selected model object.
Reselect Sol through `/model` after catalog refresh; `/reload` alone is insufficient.
Regression coverage now rejects source entries that shadow native Sol metadata.

Observed: source regression failed before removing the overrides, then the full
suite passed (67 tests, two platform skips). Each native provider effort was
verified in outgoing payloads and live marker responses. Native tool round trips,
persisted-catalog resolution, headless picker rendering/cycling, selective removal
and no-op repeat passed on all hosts. Mac needed bounded tool-smoke retries for
network failures; no persistent transport setting changed. Settings/Codex hashes
were unchanged. Independent follow-up review found no findings; it did not rerun
live validation. Shared Mac/homelab drift checks passed. The November 19 removal
follow-up is closed early. Receipts and limits: [native Sol operation](operations/shared-harness-sync.md#native-sol-62-thinking-levels--2026-11-18).

## Temporary Sol 6.2 Main Default — 2026-11-18

Historical: the native migration above has retired this bridge and completed its
November 19 exit plan early. The following records the original rollout.

Status: Executed for Pi on Mac, `homelab` and the inventoried `x1-dev` VM.
Standalone Codex passed on Mac/x1-dev; homelab remains **Blocked** by its account's
Sol 6.2 rejection and retains Astra/max. Other SSH aliases are not deployment targets.

Affected surfaces: model catalog and host-local parent selection. The owner
approved a temporary, credential-free Sol 6.2 bridge using the existing `openai`
and `openai-codex` providers. Pi stays at 1.5.2 with unchanged package pins.
Mac/homelab retain Kimi children; x1-dev retains OpenAI/Astra/high children and
its authenticated `openai` provider. Selective publication backed up changed
settings/models and x1-dev's Codex config, preserved private settings and both VM
checkouts, and did not restart sessions or copy credentials. Mac's Codex PATH
repair links only a previously absent launcher to its existing bundled binary.

**Decided: use the supported route for future model changes.** Refresh Pi's
native catalog first; if necessary, validate an official stable runtime update
through the shared migration procedure. The custom Sol entry is an explicitly
authorized temporary exception, not the long-term catalog owner. On 2026-11-19,
check Pi/catalog updates, test native resolution without the override on each
provider/host, then remove the bridge from source and live catalogs. Keep Sol
as the default. No unattended update/check is scheduled by this note.

Observed: all three Pi provider/tool round trips, native catalogs and nine child
contracts passed. Selective fixtures passed preservation, backups, no-op,
symlink and interleaved-edit guards; review prompted per-file rechecks and a
strict thinking-key assertion. Standalone Codex passed separately on Mac/x1-dev;
homelab returned `model_not_found`, so its config was not switched. No binaries
were upgraded. Rollback restores only receipt-owned files after checking for
later edits. Recovery and validation limits:
[shared sync](operations/shared-harness-sync.md#temporary-sol-62-bridge--2026-11-18).

PR validation: full Mac source suite passed (67 tests, two platform skips),
primary JS diagnostics, local-link and whitespace checks passed, and the clean
PR source matches the live Mac harness in read-only check. Independent review
found no findings; it did not independently certify the earlier deployment.

PR reconciliation: prior browser/runtime work is already merged in PRs #21/#22.
The owner authorized a separate Sol-only PR based on current `origin/main`, using
an isolated worktree to preserve the older dirty Mac checkout. This PR records
existing deployment and future policy; it does not authorize a new live rollout
or merge. Extension/package/runtime changes are out of scope.

## Stable Pi and Full Cross-Host Publication — 2026-11-16

Status: Executed on Mac and homelab — newest-stable Pi and full shared
publication passed. npm `latest` resolves to **1.5.2** (Node >=22.19.0); both installed
Node versions qualify. This supersedes the pending 1.4.0 runtime target, not the
nine extension pins. Preserve Astra/high and Kimi/Pi-medium, host-local auth and
sessions, unrelated settings/packages, and both dirty source checkouts.

Affected surfaces: runtime, host-peer compatibility and shared asset publication.
First stage exact Pi 1.5.2 with lifecycle scripts disabled and validate the retained
extensions, source regressions, native schema/TUI/resource loading and model/agent
resolution in isolated copies. Review release changes and obtain independent
review before cutover. Retain each old runtime and record launcher/config/npm
recovery receipts. Publish through the shared apply/check procedure from one
reviewed source snapshot; do not reset dirty Git trees or copy credentials/live
`.pi` trees between hosts. No cmux/browser service upgrade/restart, blanket
extension upgrade, npm audit-fix, or active Pi session restart is authorized.

The already reviewed browser-target clarification (PR #21) belongs in this
publication batch; retain its explicit local-Mac versus Linux routing without
changing browser lifecycle or treating publication as a PR merge. Check for
host-local guidance drift before replacing managed files. Re-run drift, native
loader and model/default checks independently on both hosts, plus no-op apply;
report missing Linux Kimi login and untested interactive behavior separately.
Rollback restores the exact pre-cutover runtime/launcher and receipt-owned assets
only after checking for later edits. Keep old runtimes for running sessions.

Observed: both live launchers report 1.5.2; shared apply/check, no-op repeat,
native loader/TUI/schema checks and all nine fresh model/agent contracts passed
independently on each host. Source suite: Mac 67 passed / two platform skips;
Linux 69 passed. Linux exposed a stale hardcoded downgrade-test fixture; it now
derives the next major version without changing the production guard. Review
found a missing dirty-checkout deployment recipe; the documented, exercised
snapshot procedure fixed it and re-review returned no findings.

Published archive SHA-256:
`4e9d9ffd258d012d584db71460a6b7ecd7539d13289c33a4cf56c2255ddaf977`.
Both hosts retain its source at
`~/.local/share/pi_harness_setup/releases/4e9d9ffd258d012d/source` (130 manifested
files). Checkout HEAD/status/diff comparisons passed before resuming evidence
edits; neither dirty checkout was reset, pulled or committed. Existing turn-budget
guidance was promoted into the shared source rather than overwritten.

Minimal no-tools/no-context/no-session provider calls passed for Astra/high on
both hosts and Kimi/Pi-medium on Mac. Linux Kimi remains **Blocked** on its own
login. Runtime audit was clean in both staged trees; retained extension audits
report Mac one high/three moderate and Linux one high/two moderate (DoS advisories;
no audit-fix or extension upgrade). Runtime/launcher and apply backups, the exact
source-check command, and remaining interactive/browser-service limitations are
recorded in [shared sync](operations/shared-harness-sync.md#pi-152-full-publication--2026-11-16).
No active sessions, cmux owners or browser services were restarted. Start a new Pi
process for the new runtime; `/reload` does not upgrade a running process.

## Astra Orchestration and Kimi Subagents — 2026-11-16

Status: Historical model-only step, subsequently included in the full 1.5.2
publication above. This section records the initial selective deployment;
the follow-up rollout PR captures its source with the runtime work.
Main defaults to `openai-codex/gpt-6-astra`
/ `high`; subagents default
to `kimi-coding/k3.1-pro` / Pi `medium`. Kimi maps `medium` to API `high` (not a
separate medium effort tier); encode that mapping in the portable model entry.

Affected surfaces: model catalog, subagent defaults and host-local parent choice.
Keep Pi/Subagents as owners, preserve explicit per-run overrides and unrelated
settings, and do not deploy the pending Pi 1.4.0/runtime or browser-routing batches.
Promote the credential-free model entry into the shared apply path; merge by
provider/model ID rather than overwriting private models or credentials. Publish
only the reviewed model/default assets with host-local backups, then verify native
model and agent resolution without restarting sessions. Credentials stay on each
host: initial Linux auth check reported Kimi not configured; remote inference
requires owner login, never copying Mac auth. Validate isolated merge/idempotence
and native resolution before publication; use a bounded fresh-context smoke only
where authentication is ready. Rollback restores only this batch's changed files
from its per-host backup after checking for subsequent edits. Existing resumed
sessions retain their model; defaults do not switch the current conversation.

Observed: 16 apply regressions passed with one platform skip; primary JS and
whitespace checks passed. Independent review found no findings. The selective
publisher passed an isolated-HOME preservation/no-op fixture. Both hosts passed
native catalog checks and all nine fresh-context launch contracts, before and
after publication, using Pi 1.2.0 / Subagents 0.40.0. The verifier first needed a
fix for Linux's hoisted npm dependency layout; final checks passed on both.
Only `~/.pi/agent/settings.json` and `models.json` changed. Mac's default-model
(no per-call override) fresh child returned `KIMI_DEFAULT_OK`; Linux Kimi auth
still reports `credentials_not_configured`, so remote inference is **Blocked**
until `/login kimi-coding`. Tool use/unattended reliability remain **Untested**.

Recovery receipts and retained checker/publisher scripts are in host-local
`~/.config/pi_harness_setup/backups/2026-11-16T06-33-36.041Z-astra-kimi/` (Mac)
and `2026-11-16T06-33-36.763Z-astra-kimi/` (Linux). Mac had prior model/default
files; Linux's receipt records that `models.json` was absent. Selective check is
clean on both. Full harness check is deliberately not clean: Mac's pending source
requires Pi 1.4.0 while live remains 1.2.0; the older Linux checkout reports
settings drift and would restore the old Sol default. Do not full-apply that
older checkout. Publish the reviewed source revision before the next full sync;
no Git push/merge or remote checkout modification occurred in this pass.

## Kimi Model Setup — 2026-11-16

Status: Trial — local setup, OAuth readiness and minimal live inference passed;
coding/tool use, unattended work and Linux remain Untested.

Affected surface: model catalog and host-local model selection. Keep Pi's built-in
`kimi-coding` provider and Pi Subagents as their existing owners. Add only the
missing `k3.1-pro` model in the Mac's previously absent `~/.pi/agent/models.json`;
use explicit launch commands for Pro/high and existing `kimi-for-coding`/low.
Preserve parent/subagent defaults, packages, pending Pi 1.4.0 work and Linux.
No credential values or existing sessions were inspected/copied. The owner
completed native login; Pi's credential-status command reported OAuth ready.
Configuration validation passed with Pi 1.2.0 in an isolated HOME. Subsequent
no-tools/no-context/no-session live calls returned the requested markers for
Pro/high and K2.8/low; neither sent repository contents.
Rollback removes only the added model entry (or the file if otherwise unchanged).
Reproduction and acceptance: [Kimi setup](guides/kimi.md). No full apply or upgrade.

## Teach Right-Pane Delivery — 2026-10-31

Status: Blocked after native trial — Linux placement and Mac projection disagree.
The owner's implementation condition did not pass. No delivery assets changed
or published; no cmux/Pi upgrade or restart.

Affected surfaces: presentation skills/prompts, remote UI and background-command
lifecycle. Keep native cmux SSH as transport owner and background-tasks 0.6.0 as
the server owner. Serve a dedicated artifact directory on Linux loopback for at
most three hours; terminate on Pi exit/reload. No detached service or persistent
server. Open once to the right of the parent terminal without stealing focus;
retain canonical Linux receipts and re-query projected native handles rather
than closing/recreating panes. Keep the delivered page open for the reader.

First inspect installed API/help, then test in a uniquely named disposable SSH
workspace using synthetic content and bounded fixtures. Preserve all existing
workspaces, processes and private state; clean up only receipt-owned resources.
Validate right placement, unchanged parent/focus, rendered Linux marker, stable
resource counts after reconciliation and explicit server shutdown. Do not reuse
the known-failing native routing runner or infer general transport stability
from one successful creation. If blocked, report evidence instead of shipping
unverified split commands. Update the shared recipe/callers and retained checks,
then obtain independent review. Any publication is limited to reviewed delivery
assets with backups on both hosts; no full apply of the pending Pi 1.4.0 batch.
Rollback restores only those assets; no transport reset is authorized.

Observed on Mac **0.65.2 (111), 9d01f956c** and Linux helper **a9b104f3…**:

- Native SSH created one disposable workspace without changing the user's focus.
  Its synthetic HTTP fixture bound Linux loopback with a four-minute deadline.
- `pane <parent> split --right --ratio 0.5 --correlation-key <key>` creates a
  terminal placeholder, not a browser. `pane <new> tab create browser --url
  <fixture-url> --correlation-key <key>` then returned the correct right-pane
  browser receipt. Each mutation ran once; no retry/close/recreate repair.
- Linux `screen ... show` placed and selected the browser in the right leaf.
  Mac's scoped native tree instead placed it as an **unselected left-pane tab**;
  the right pane still displayed its terminal placeholder. This is a failed
  right-pane acceptance even though the page eventually rendered the Linux marker.
- An 82-second read-only sampler observed settled surface counts/IDs and rendered
  content after initial readiness timeouts. That sampler did not assert placement
  or visibility and is **not** a passing delivery gate. A later placement assertion
  ran after fixture expiry and failed with no browser in that snapshot; do not
  conflate that lifetime-confounded failure with the earlier live placement mismatch.
- The fixture exited at its deadline. Only the recorded Linux workspace, native
  workspace and dedicated forward for the fixture port were closed. The origin,
  native/Linux test workspaces and local forward listener were verified absent.
  The original selected workspace/terminal remained unchanged.

The [helper's pinned public operation catalog](https://github.com/manaflow-ai/cmux/blob/a9b104f3cb7d3808cf7eb5ae08b4819333b25870/cmux-tui/spec/resource-operations-v2.json)
returns `CreatedTerminalPath` for `pane.split`; `tab.create_browser` has no split
or focus control. No supported atomic no-focus browser split was established.
Do not promote guessed flags, private raw commands, or native focus/reopen loops.
Retest a verified upstream projection fix or a separately reviewed Mac-controller
path before enabling right-pane delivery. Temporary trial artifacts stay outside
Git; no general transport-stability claim follows from this one fixture.

Lifecycle source review: background-tasks 0.6.0 accepts `timeoutSeconds: 10800`
and terminates foreground-owned process groups on `session_shutdown` (normal
exit/reload). It does **not** guarantee cleanup after SIGKILL/crash, because its
own timeout also dies with Pi. No lifecycle implementation or real Pi exit/reload
test was performed after the layout gate failed; retain this limitation before
promising an unconditional no-orphan server lifetime.

## Pi 1.4.0 and Model Defaults — 2026-10-31

Status: Implemented; isolated Mac validation passed and independent review
found no actionable defects. No live runtime upgrade or host publication in this pass.

Affected surfaces: runtime, host-peer compatibility, model defaults and subagents.
Target Pi **1.4.0** with the existing extension pins and owners. Set the fresh-install
parent template to `openai-codex/gpt-6-astra` / `high`; retain the shared
`openai-codex/gpt-6.1-sol` subagent default and existing role thinking levels
(scout/researcher medium, planner/reviewer high, worker xhigh). Preserve existing
host-local parent choices and explicit per-run model overrides.

Review the exact-version peer repair against the real 1.4.0 runtime before
changing its guard. Validate isolated install/apply, no-model native loading,
schema/TUI identity, agent discovery/model resolution, drift and idempotence,
plus the source regression suite. Keep credentials, sessions, live package trees
and services untouched. Live Mac/Linux deployment and interactive/provider
acceptance remain **Untested**. Publish only after the separate runtime migration
and host checks in [shared harness sync](operations/shared-harness-sync.md).
Rollback source by reverting this batch; future live deployment must retain the
old runtime and back up changed config/packages before applying.

Observed: source suite **66 passed / two platform skips**; primary JS diagnostics,
syntax and whitespace checks passed. A clean temporary HOME with real npm Pi
1.4.0 and all nine pinned packages passed apply, drift, no-op reapply and the
native loader (20 schemas, no warnings/errors, shared TUI identity and full
resource discovery). Native Subagents discovery resolved all nine agents to
Sol, retained all five role thinking/context settings, and confirmed both Astra
and Sol in Pi's bundled model catalog. Standalone Lens built a one-file graph;
analyze help exited successfully. No provider calls or live state were used.
The isolated extension-tree audit reports two moderate findings from one
[minimatch advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249), counting
Lens as an affected dependent; no dependency fixes or pin changes were applied.
Existing host trees, Linux and interactive behavior still need migration checks.

## Explicit Browser Target Selection

Status: PR #21 merged at `83fd6e8`; client and skills published with the Pi 1.5.2
batch above. Native browser/model routing acceptance remains **Untested**.

Affected surfaces: browser skill routing, tool/command descriptions and usage docs.
Keep ADR 0016's existing owners. Default unspecified page-opening requests from
local Mac Pi to native cmux; use shared Linux Chrome only for a user-selected
Linux/shared target. Clarify ambiguity before acting, never silently fall back
between browsers, and do not mistake a connection lease for target preference.
This is routing guidance, not a new runtime enforcement or consent mechanism.

Original source validation: extension wiring and apply tests passed (35 passed,
one platform skip); independent read-only review found no findings. JS primary
and whitespace checks passed; dependency-free TypeScript host imports remain an
editor limitation. The later batch passed native loader checks on both hosts,
not browser lifecycle/viewer revalidation. Rollback restores only these managed
assets from the publication receipts; never reset browser state or live sessions.

## Shared Browser PR Review Follow-up — 2026-10-16

Status: Implemented and source-validated; PR #20 update authorized by the owner.
No merge or live host publication/restart in this pass.

Affected surfaces: viewer authentication, dependency validation, tests and docs.
Fix same-URL viewer reload reauthentication without replacing owned panes;
require successful dependency inspection before publication. Relocate the reused
dependency installer before removing the obsolete trial launcher/checker. Keep
lease/consent, sandbox, secret isolation, bounded operations and cgroup cleanup.
Consolidate executed narratives into history and remove unrelated formatting churn.
Validation: full Mac source suite **64 passed / two expected skips**, JS/shell
syntax, local doc links and actual Pi source loading in an isolated HOME passed.
Independent review found a tunnel-loss/readiness race; its fix and regression
passed re-review with no remaining findings. Native revalidation of this
follow-up remains **Untested**. Revert the source follow-up commit if needed;
no live runtime rollback is part of this pass.

## Shared Browser and cmux Maintenance — Current Status

The on-demand service/client and both browser skills were published on Mac/Linux.
Mac cmux **0.65.2 (111)** and its manifest-selected Linux helper **`a9b104f3…`**
were installed under explicit maintenance authority, with private recovery copies
and scoped owner retirement. Targeted manual checks passed; **both automated
native routing receipts failed**. Keep that trial runner away from active work.
No merge authorization is implied by publication or source CI.

- Architecture and trust boundaries: [ADR 0016](decisions/0016-use-a-service-owned-shared-browser.md).
- Current install/use/recovery: [shared browser operation](operations/shared-browser.md).
- Cutover, publication evidence and unresolved transport cause: [maintenance record](history/2026-10-16-cmux-maintenance.md).
- Superseded proof of concept and measurements: [browser trial evidence](history/2026-10-15-linux-browser-trial.md).

## Shared Harness Deployment — 2026-10-15

Status: Executed — the owner subsequently authorized necessary execution and
merge, superseding the earlier review-only hold. PR #17 is merged at `50e9aea`;
issue #18 closed automatically. Both macOS and Ubuntu CI passed on `3b641c0`.

Mac applied the merged profile with a full config/npm recovery snapshot. Drift,
the real no-model loader and no-op reapply passed. Parent model preferences,
unrelated `pi-diff`, retained dependency versions and the existing stash survived;
no new packages were installed. This changes no package pins or surface owners.

The homelab's live profile was already current. Its dirty checkout remained on
`fix/shared-harness-parity` at `c8bedbc`; an uncommitted test edit was preserved.
A temporary detached worktree at `50e9aea` passed all 37 tests, drift, no-op apply
and the real no-model loader. The worktree was removed; the original checkout's
HEAD, status and test diff hash were unchanged. Do not force-pull/reset that
checkout: its local edit still needs deliberate reconciliation before Git sync.

Credentials and sessions remain host-local. No active session/service restart,
provider smoke call or speculative npm audit fix occurred. See the
[sync operation](operations/shared-harness-sync.md) for recovery/evidence.
Interactive UI/BTW acceptance remains a separate user check.

## Shared Harness Mac Review Fixes — 2026-10-15

Status: Merged in PR #17 after independent review found no findings and both
macOS/Ubuntu CI passed. The following is pre-deployment review evidence.
Tracking: [issue #18](https://github.com/Hong-yiii/pi_harness_setup/issues/18).

Fix runtime discovery behind a regular cmux forwarding launcher while retaining
exact package/version checks and direct npm symlink support. Add isolated-HOME
regressions for successful forwarding and invalid/missing host resolution before
writes. Replace removal of the known test directory symlink with unlinking, and
assert its target survives. Run the Mac tests, Linux CI, and the live read-only
Mac drift check without changing PATH; obtain independent review. Keep the
existing stash and installed settings/packages untouched. PR #17 should close
issue #18 only when the owner merges it.

Observed on macOS / Node 24.4.1: both regression cases failed before the fix;
the full suite now reports 35 passed, zero failed, and two Linux-only skips.
The native cmux PATH read-only check now reaches the expected drift report;
protected config/package-file hashes and backup inventory remained unchanged.
Independent read-only review found no actionable findings; it did not rerun the
checks or certify CI. Syntax, workflow YAML, changed-document links, whitespace,
and redacted patch secret scan also passed. CI now includes macOS and Ubuntu.
No package install, live apply, provider call, session restart, or stash restore.

## Cross-Host Harness Parity — 2026-10-15

Status: Merged and deployed on Mac; Linux verified against the same merged
revision. The following records the initial Linux rollout; current evidence is
in the deployment section above and the sync operation.

Mac and Linux must apply the same portable harness, not independently selected
features. Promote Open TUI, neon-sakura, and BTW (including its reviewed skill)
into the shared pinned profile. Pi Subagents remains the delegation owner;
Open TUI replaces the active Observability footer. Preserve Observability's
installed state but disable its extensions. Pin Pi 1.2.0 after isolated Linux
compatibility checks; do not upgrade unrelated extensions or background tasks.

Root cause: the profile/bootstrap still targeted Pi 0.83, new capabilities were
recorded as host-only exceptions, and apply let existing settings override
managed intent while omitting subagent capacity. A Git pull alone cannot deploy
configuration. Make apply converge the managed settings/assets on either host,
add a read-only drift check, and test both from isolated HOME directories.

Keep credentials, sessions, browser data, generated dependencies, OS paths,
transport hooks, and interactive model selection host-local. Back up all changed
files before deployment; retain the existing Linux runtime/package tree for
rollback. Protect the October host-peer repair from npm reconciliation; test
fresh loading without credentials or inference before promotion. No active Pi,
cmux owner, shared service, networking, or system-package restart is authorized.
The Mac must run the same check/apply after publication; no Mac deployment is
claimed from Linux. Reload only with background jobs idle; UI changes should
be accepted in a fresh session. Record untested interactive behavior explicitly.

Observed: 33 dependency-free tests pass, including mismatched host starting
states, JSON formatting/key-order invariance, idempotence, read-only check,
symlink/preflight refusal, restored-shadow
and stale-link detection, partial fresh-install recovery, and downgrade refusal.
Both clean-install and existing-tree rehearsals passed the real Pi 1.2 loader.
Independent review findings were fixed; final re-review found no findings.
Live publication task `b4ac9e425` passed shared drift and native loader checks:
BTW skill/commands, Open TUI alone, neon-sakura, selected skills/prompts, 20 core
schemas and shared TUI identity. Follow-up `be0c88d26` passed a one-file Lens
graph, native 50/12 limits and no-op reapply. No model/provider call or session restart.
Only theme/package settings changed; parent model and all pre-existing dependency
versions were preserved. The prior runtime remains intact. One pre-existing high
brace-expansion DoS finding remains; no unrelated audit fix was run.

Recovery: `~/.config/pi_harness_setup/backups/2026-10-14T20-13-09-219Z-shared-parity/`
(config/npm snapshot), and `20261015-parity-runtime-9B3cX5/` under the same backup
root (old launcher, source/evidence and runtime receipt). Host registry updated.
These are the original Linux recovery records, retained after the subsequent
Mac deployment. Full interactive UI/BTW behavior remains **Untested**.
Current operation: [Shared harness sync](operations/shared-harness-sync.md).

## Local BTW Side-Question Trial 2026-10-15

Status: Historical local trial; its host-only scope and disabled skill are
superseded by the cross-host parity batch above. Interactive acceptance pending.
The following records the original operation, not current reconstruction.

Affected surfaces: side-question UI, model context, and filesystem authority.
Install only `npm:pi-btw@0.8.0` at local user scope on Pi 1.2.0; disable its
optional bundled skill. Use `/btw:ask` for structurally read-only side questions.
Plain `/btw` and `/side` retain upstream write/bash authority and must not be
used as a concurrent writer in the main agent's working directory.

Keep Pi Subagents as the delegation owner and Open TUI as the persistent UI
owner. No child extension configuration, new model/provider, background-task
upgrade, homelab change, or full-profile apply. Leave the shared Pi 0.83 profile
unchanged because this package requires Pi >=0.85.1 and <2.

Observed: installed exactly 0.8.0, filtered its bundled skill, and passed the
exact settings-delta check. All existing direct and lockfile package versions
were unchanged. Pi 1.2's real loader registered ten commands and no ambient
model tools in an isolated agent directory. Source inspection confirmed the
read-only allowlist; live provider/UI integration remains **Untested**.

npm audit reported two pre-existing dependency findings (one high, one moderate),
and npm warned about an existing ast-grep install script pending approval.
No automatic fixes or script approvals were made. Reproduction, backup,
validation limits, usage, and rollback: [Side questions](guides/side-questions.md).
Roll back with `pi remove npm:pi-btw@0.8.0`, preserving unrelated settings and
session history; reload only after background jobs finish.

Trust: the extension executes with the Pi process's permissions. Read-only tool
selection prevents normal side-agent writes, not arbitrary extension code or
reading sensitive files. Inherited conversation context is sent to the selected
provider; side history is persisted locally even when excluded from main context.

## cmux Remote Artifact Delivery Migration — 2026-10-15

Status: Executed and published on Mac and homelab; active sessions should `/reload`.

Affected surfaces: remote UI, skills, prompt templates, and operating guidance.
Keep native cmux SSH as the owner; replace obsolete remote CLI-relay assumptions
with the existing cmux-tui session API and native Mac projection. No new relay,
package, global `cmux` alias, socket-policy change, or owner upgrade.

Approved scope:

- validate Linux-initiated browser creation and notification delivery in one
  disposable native SSH workspace, with loopback-only fixtures and deadlines;
- preserve existing terminals/owners and remove only recorded test resources;
- update `teach`, deep-research, and current remote guidance;
- back up and publish only the changed skill, shared reference, and prompt to
  both hosts; do not run full apply or change the remote checkout.

Observed: the Linux-created browser rendered the Linux marker rather than the
same-port Mac decoy; origin loss failed closed. Notification creation/clear
synchronized to the correct native workspace. Test tabs, terminal, workspace,
fixtures, and the exact retained forward were removed. The original terminal
and owner PID/generation remained intact. Native handles changed during initial
reconciliation, so the recipe retains Linux receipts and re-queries native
handles instead of retrying creation.

Validation: Pi skill/template loading and argument expansion passed, with one
manual teach skill and no accidental reference discovery. The exact preflight
resolved the live terminal read-only. `python3 scripts/check-cmux-artifact-delivery.py`
checks shell syntax, six target-resolution cases, and missing/invalid socket
guards. Independent source review found no issues; it did not independently
observe live acceptance. Publication rehearsal checked stale-content abort,
backups, intended files, and unrelated-file preservation. All three published
files on both hosts matched source hashes.

Host-local backups are under
`~/.config/pi_harness_setup/backups/20261015-cmux-delivery-<private-run-id>/`.
The receipt identifies the two previous files and new reference. Rollback restores
only those two files and removes the new `teach/references/artifact-delivery.md`,
after checking for later edits, then `/reload`. No unrelated settings, packages,
credentials, sessions, or legacy relay metadata were changed. The existing apply
script already copies skill directories recursively; no profile entry is needed.

Acceptance, upstream chronology, and untested limits:
[cmux 0.65.1 operations](operations/cmux-upgrade-0.65.1.md).

## Local Open TUI Selection and Background-Task Review 2026-10-14

Status: Historical local selection, promoted to the shared profile by the
cross-host parity batch above. Full interactive acceptance pending. The following
records the original local operation; its host-only scope is superseded.

Affected surfaces: local UI and human-visible status. The user-selected
`pi-open-tui@0.3.11` owns the header/editor/footer and turn stats on local Pi
1.2.0. Retain the existing `neon-sakura` palette, allow only that theme from
`awesome-pi-themes`, and disable its companion extensions. Disable
`pi-observability` extensions to avoid a competing footer; its package/state
remain installed, but `/obs` is unavailable while disabled.

The shared profile and homelab are unchanged. This local override requires
Pi >=1.0 and is not yet a cross-host rollout. Backed-up settings changes passed
exact-delta checks; the selected theme passed Pi's schema. A full profile apply
may re-enable the shared observability owner. Restart/interactive acceptance
and rollback are documented in the linked operation.

The background-task update notice was investigated, not applied:
`pi-background-tasks@0.6.0` remains pinned. Version 2.6.10 supports process-only
mode, but its stale peer range and incomplete latest-Pi compatibility testing
need an isolated Pi 1.2.0 check before a live upgrade. No replacement was chosen,
no peer constraints were forced, and the update notice was not suppressed.

Scope and trust: no new installs by the agent, vendor patches, credential or
session reads, remote changes, or full-profile apply. Live settings remain
host-local. Reproduction, source evidence, validation limits, and selective
rollback: [Open TUI local setup](operations/open-tui-local-setup.md).

## cmux Upgrade Acceptance Trial 2026-10-07

Status: Trial — user approved implementation and a PR; native Mac validation pending.

Affected surfaces: remote/mobile, UI, deterministic automation, and safety.
Native cmux remains the control-plane owner; explicit repo-owned test code is
its acceptance oracle. No ambient extension, installer, CI daemon, or competing
remote controller is introduced.

Build the test-only gate first under `tests/cmux/`, with dependency-free Node
fixtures and unit tests. Drive the native cmux browser rather than counting curl
or a manual SSH tunnel as browser success. Reproduce the 0.65.0 regression using
distinct Mac/Linux markers on the same loopback port, fresh requests, and a
remote-origin shutdown check. Record exact inputs, version evidence, bounded
outcomes, and cleanup. Unknown APIs, missing prerequisites, and unexercised
required gates must remain BLOCKED, never silently pass.

Use an explicitly selected, already-connected SSH workspace; do not bootstrap
or replace its shared helper. Fixtures have independent deadlines and contain
synthetic data only. Preserve existing tabs, terminals, configuration,
credentials, and active sessions. Any reconnect test must be demonstrably
isolated; no shared carrier/app restart is authorized by a smoke-test command.
Receipts stay under ignored `tmp/`, not Git. Hosted CI exercises the harness and
fixtures only, without Mac/homelab credentials or untrusted self-hosted jobs.

The upgrade runbook covers pinned candidates, baseline comparison, genuine
isolation, promotion approval, post-install verification, and migration-aware
recovery. Installer automation follows only after the native verifier is proven
on a Mac; creating a second workspace is not installation isolation. No cmux
upgrade, downgrade, restart, or firewall change is part of this implementation.
Rollback of this source-only trial is reverting its files; completed tests must
remove only their own resources. Native acceptance remains **Untested** until a
real Mac run supplies evidence; simulated CI results cannot authorize promotion.

Implemented source: [`operations/cmux-upgrade.md`](operations/cmux-upgrade.md)
is the runbook; `automation/cmux-upgrade.mjs` labels verification phases and
compares private receipts. The executable gate covers native local/remote browser
identity, origin loss, and owned-resource cleanup. Terminal/Pi, notification,
isolated reconnect, running-app identity, and installation/recovery gates remain
unautomated; every receipt retains `upgradeApproved: false`.

Validation (2026-10-08 SGT): 25 Node self-tests passed on Linux, including the wrong-host oracle,
independent fixture expiry, EOF/forced cleanup bounds, failed-baseline cleanup
regression, and the native CLI's Linux BLOCKED guard. JavaScript syntax, primary
LSP error checks and whitespace checks passed. Independent review found a
comparison loophole in baseline cleanup/control handling; a red regression test
reproduced it and the shared comparison gate was corrected; final re-review found
no issues. No native cmux, SSH, model call, installation or live configuration
change was used for these tests.

## Subagent Parallel Capacity 2026-10-12

Status: Executed on homelab — owner requested 12 concurrent agents and 50 total
agents; interpreted as 50 tasks per batch, with 12 running and the remainder queued.
Existing Pi sessions need `/reload` to adopt the new config.

Affected surface: subagents; Pi Subagents remains the sole owner. Set native
`parallel.maxTasks=50` and `parallel.concurrency=12` in a versioned config and
publish only that file to the homelab. Preserve the default 20-task per-run
ceiling, unlimited session launches, models, tools, depth, and unrelated edits.
Explicit per-call concurrency still overrides the default, subject to the
per-run ceiling; this is not a machine-wide concurrency cap.

Back up any existing config (record absence if new) before publication. Do not
run full apply, install packages, restart sessions, or launch a model fleet.
Verify source/live equality, native config resolution, and a no-model scheduler
check with 50 items and peak concurrency 12. Reload Pi when children are idle
before using the new limits. Keep one writer per checkout; use worktrees for
parallel writers. Provider capacity and 12-agent real workload behavior remain
**Untested**. Rollback removes only the two new fields, preserving later edits;
remove the new config only if it still matches the deployment receipt.

Observed: native loader resolves the published 50/12 values; a 50-item no-model
scheduler check completed with peak concurrency 12. Source/live bytes match;
settings, agent definitions, npm manifests/lockfile are unchanged. Retained check,
absence record and hashed receipt:
`~/.config/pi_harness_setup/backups/20261012T140645Z-subagent-parallel/`.
No live model fleet or restart was performed. Rebuild/publication is a manual
config merge, not full apply; see [parallel capacity operations](operations/initialize-packages.md#subagent-parallel-capacity--2026-10-12).

## Subagent Default Model 2026-10-12

Status: Executed on homelab — owner requested GPT 6.1 Sol for all subagents.

Affected surface: subagents; Pi Subagents remains the owner. Set the native
`subagents.defaultModel` to `openai-codex/gpt-6.1-sol` in versioned and live
user settings. Replace the five role-specific model pins with their existing
thinking levels so all nine discovered agents use the shared default. Preserve
parent model, prompts, permissions, packages, and unrelated local edits.
Back up the six live files first; publish only these configuration changes,
not full apply. Verify registry availability, native discovery for every agent,
source/live equality, and unchanged unrelated settings. No model call or service
restart is required. Roll back only the changed settings field and five agent
files from the backup after checking for subsequent edits. Existing sessions
may need `/reload`; explicit future per-run/project model overrides still win.

Observed: registry lists the exact model; native discovery and this session's
live model mapping resolve all nine agents to Sol. The five role thinking levels
and all unrelated settings are unchanged; deployed agents match source. No model
inference was run (**Untested**). Backup:
`~/.config/pi_harness_setup/backups/20261011T192826Z-subagent-sol/`.
See [model-default operations](operations/initialize-packages.md#subagent-model-default--2026-10-12).

## Coordinated cmux Rollback 2026-10-08

Status: Historical Linux preparation on October 8; Mac rollback completed on
October 9, then superseded by the [0.65.1 upgrade](operations/cmux-upgrade-0.65.1.md)
on October 14. The preparation plan and observations below describe October 8,
not current cutover instructions or live process state.

Affected surfaces: remote/mobile, UI, session recovery, and safety. Target the
official `0.64.25` Mac release and its matching Linux amd64 `cmuxd-remote`
artifact, not an arbitrary older `cmux-tui` revision. `0.64.25` is the issue
reporter's last-working release; this host's older verified helper is `0.64.22`.
End-to-end `0.64.25` behavior is **Untested** here.

Inspect and preserve this Pi session, its detached `cmux-tui` owner, the current
on-disk helper, and the existing `0.64.22` helper. The daemon currently owns a
deleted executable inode: preserve its executable bytes as recovery evidence,
not its memory, credentials or terminal contents. Download and checksum-verify
only the matching legacy helper/manifest into protected storage, then stage the
binary in its version-specific native cmux location without overwriting anything.
Do not stop a shared daemon, replace the active executable, alter relays/sockets,
start a listener, or claim that staging switches the active transport.

The Mac agent must checkpoint active work, back up the app/private settings,
verify the official pinned DMG and embedded helper manifest, and perform the
approved app downgrade from an independent local terminal. Fresh legacy SSH
sessions are required; importing live `cmux-tui` PTYs into the old helper is not
assumed. Verify terminal, remote-browser origin and notification behavior before
calling the rollback working. Keep current helpers/state for recovery; remove a
staged binary only if its recorded hash is unchanged and it has never been
activated. No migration/destructive cleanup or Linux reboot is part of this pass.
Record operations and the pending cutover in the host service registry and a
private handoff. Preserve the unrelated dependency-repair edits and PR worktree.

Observed: official `0.64.25` Linux amd64 helper staged without replacement at
`~/.cmux/bin/cmuxd-remote/0.64.25/linux-amd64/cmuxd-remote`; release digest,
checksum list and manifest agree, and `version` returns `0.64.25`. The original
Rust daemon, Pi process, four workspace IDs and original executable hashes all
remain unchanged. A bounded one-shot stdio hello handshake passed and exited 0;
no persistent legacy daemon, PTY or listener was started. Protected recovery
receipt and executable copies are under
`~/.config/pi_harness_setup/backups/20261008T143017Z-cmux-rollback-lfmwkvn2/`,
with a runnable read-only staging check and a private Mac-agent handoff.
See [coordinated rollback](operations/cmux-rollback.md). The current v1 browser
runner rejects legacy backends by design; its unit CI is not rollback acceptance.
At preparation time, Mac cutover and native terminal/browser/notification
acceptance were pending. The subsequent Mac installation is recorded in the
rollback runbook; native browser acceptance on 0.64.25 remains **Untested**.
Current release evidence belongs to the October 14 upgrade record.

## Homelab Host-Dependency Repair 2026-10-07

Status: Executed — user-authorized dependency-only backport; verified on homelab.

Affected surfaces: web/search, code exploration, subagents, and shared runtime
modules. Keep the existing owners and versions (`pi-web-access@0.17.1`,
`pi-lens@3.8.74`, `pi-subagents@0.40.0`). The inspected host is now Pi `1.0.4`;
this repair does not upgrade Pi or revise the repository's older runtime pin.

Backport only the documented host dependency contract: move `typebox` and
Lens's `@earendil-works/pi-tui` to wildcard peers; normalize Subagents' existing
`pi-ai` peer to `"*"` too. Quarantine the three installed duplicate library
directories without leaving symlinks in their place. A stricter regression
proved even symlinks to the host's physical libraries bypass the bundled Pi
runtime and duplicate its TUI class; that interim attempt was rolled back.
Removal alone breaks Lens's standalone CLI, so preserve its three npm bin
commands with a small standalone-only Node resolution launcher. Its hook maps
the two host peers only within the separate CLI process, never inside Pi.
Test first in a disposable package-tree copy; back up original manifests,
libraries, and bin symlinks outside resource loading paths. Preserve settings,
locks, credentials, session data, unrelated packages, and uncommitted docs.
Do not run full apply, npm reconciliation, or restart active Pi sessions.

Validation: reproduce all three warnings with Pi's native resource loader;
require no warning/load errors, all 20 tool schemas, no native shadow copies,
shared Lens/Pi TUI class identity, and a standalone graph build. Leave a runnable
regression check in `scripts/check-pi-host-peers.mjs`; CLI launcher source is
`scripts/pi-lens-host-cli.mjs`. No model call or persistent worker is needed.
Rollback restores the three manifests, library directories, and original bin
symlinks after checking for later changes. This is a local compatibility
backport: reinstalling these pinned releases restores their original metadata
and copies, so recheck after future package operations rather than claiming
an upstream or lockfile fix.

Observed: final fresh bundled load passes with zero warnings/errors, 20 compiled
tool schemas, no shadow libraries, and identical Lens/Pi TUI classes. Standalone
graph build and analyze-help pass through deployed wrappers. Settings and npm
root/lockfile hashes are unchanged. No model call, persistent worker, or service
restart occurred. MCP/full-session behavior remains **Untested**. The live
interim symlink attempt was fully rolled back before applying the accepted fix;
its failed identity evidence is retained. CLI help alone did not load factories
and is not counted as validation. Backup and final receipts:
`~/.config/pi_harness_setup/backups/20261007T065208Z-host-peers/`.
See the [package runbook](operations/initialize-packages.md#homelab-host-dependency-backport--2026-10-07)
for exact deployed paths, recheck, and drift-checked rollback. Existing sessions
were left running; start fresh Pi processes when convenient.

## Homelab Asset Publication 2026-09-26

Status: Executed on homelab after the user's latest-pull/deploy request

Affected surfaces: user-scoped agents and prompt templates only. Publish merged
commit `3b7f931`: the five standard agents, four delegation templates, and new
`deep-research` template. Pi Subagents remains the delegation owner.

The nine existing destinations match the pre-pull `ac9b65a` baseline; the new
template is absent. Back up all existing destinations before file-only publication.
Do not run bootstrap/full apply, reinstall packages, change settings/skills, or
restart active sessions. Leave observed Node `24.20.0` and Pi `0.84.4` unchanged.
Verify deployed bytes, native template loading/argument expansion, resolved agent
contracts, and a bounded read-only child smoke. Full research/HTML-delivery
behavior remains **Untested**. Roll back the nine existing files from the backup
and remove only the newly added template, then reload Pi.

Observed: all ten deployed files byte-match `3b7f931`; settings and npm package
manifest/lockfile hashes are unchanged. Pi's native loader discovered all five
templates and passed quoted/empty argument expansion and seven-section checks.
Live subagent discovery shows all five revised descriptions and fresh defaults;
a fresh read-only planner child returned the required six-section handoff without
implementing. This does not establish general behavioral or inheritance coverage.
Backup: `~/.config/pi_harness_setup/backups/20260926T090850Z-homelab-assets/`
(nine original files plus `deployment.json`). No daemon or listener was added;
active sessions were not restarted. Use `/reload` for template discovery.

## Deep Research Prompt Trial 2026-09-26

Status: Trial — merged and published on homelab on 2026-09-26; behavioral validation pending

Affected surfaces: prompt templates, subagents, research continuity, safety, and
HTML review delivery. Existing packages retain their authority; no new tools,
skills, agents, or runtime hooks are introduced.

Scope:

- add [`deep-research.md`](../pi/agent/prompts/deep-research.md) for
  `/deep-research <question>`; keep the compact `/research` template unchanged;
- preserve the original goal and current tasks in a durable Markdown scratchpad,
  with separate branch notes and isolated experiments where authorized;
- leave investigation methods flexible while defining seven review landmarks,
  first-principles teaching, evidence references, and revision handling;
- make section 3 show the actual research trajectory, including failures,
  inconclusive attempts, abandoned branches, recoveries, and changes in understanding;
- borrow teach's HTML presentation, not its read-only/disposable-notes restrictions;
- keep generated reports, experiment artifacts, and host-local paths out of this PR.

Design references: [Anthropic's multi-agent research account](https://www.anthropic.com/engineering/multi-agent-research-system),
[its public lead-agent prompt](https://github.com/anthropics/claude-cookbooks/blob/main/patterns/agents/prompts/research_lead_agent.md),
and [OpenAI's deep research guidance](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt).
These informed continuity, synthesis, and verifiable output; fixed agent counts
and mandatory research procedures were deliberately not adopted.

Publication and rollback:

- the source PR did not modify live Pi; the subsequent user-authorized homelab
  publication is recorded above; do not run the full apply script for this asset-only update;
- after approval, review and publish only this template to
  `~/.pi/agent/prompts/deep-research.md`, backing up any existing destination;
  reload Pi for discovery;
- the full apply script already copies prompt assets for future rebuilds;
  the nine-file subagent publication procedure does not include this new file;
- roll back a later publication by restoring its backup or removing only the
  newly added template, then reload Pi.

Validation: check template frontmatter, argument expansion, the seven report
sections, trajectory/failure coverage, whitespace, and an independent read-only
review. After publication, smoke-test one bounded investigation for scratchpad
resume, branch evidence, honest failed-test reporting, and HTML delivery locally
and through remote cmux. End-to-end research, compaction recovery, and remote
report delivery for this template remain **Untested**; prompt instructions alone
cannot guarantee recovery from an abrupt interruption.

Observed static validation: Pi's template loader parsed the frontmatter and
expanded quoted/multiword and empty arguments; seven-section and trajectory
checks passed. `/research` is unchanged, whitespace checks passed, and diagnostics
reported no issues. Independent review prompted explicit agent discovery and a
finite presentation-server lifetime/cleanup guard; final re-review found no issues.
These checks did not execute a research task or publish the template.

Trust: use existing tool permissions and delegation limits. Isolated directories
are not an OS sandbox. Do not transmit private research material in public web
queries, include secrets in reports, or expose a workspace through a public
listener. Experiments needing broader authority require approval.

## Subagent Contract Update 2026-09-24

Status: Executed locally on 2026-09-26 after user approval

Affected surfaces: subagents, safety, and delegation prompt templates.

Approved scope:

- keep the five existing roles and models; define responsibility and quality
  without mandatory investigation procedures;
- retain explicit handoff sections: scout evidence and starting point, reviewer
  assessment dimensions and evidence labels, researcher sources/uncertainties,
  planner file-level steps/validation, and worker outcome/checks/remaining work;
- put task-specific context, scope, and success criteria in the parent brief;
- enable trusted project-context inheritance and explicit fresh context for
  planner and worker, matching the existing read-only roles;
- give researcher the existing web owner's search/fetch/source-check tools;
- retain worker's normal tool access deliberately for this prompt trial; neither
  its fresh context nor inspection-only bash in other roles is a sandbox;
- preserve the original request through handoffs, inspect blocked results before
  continuing, and let the parent decide which review findings warrant fixes;
- publish only the five agents and four prompt templates at local user scope;
  keep package agents, models, packages, global instructions, settings, skills,
  and the homelab unchanged. Pi Subagents remains the sole delegation owner.

Design references: [Anthropic context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents),
[Codex role examples](https://learn.chatgpt.com/docs/agent-configuration/subagents#example-custom-agents),
and [Pi's worker example](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/examples/extensions/subagent/agents/worker.md).
These support a small role prompt plus a concrete task brief, not a prescribed
sequence of tool calls. Broad behavioral effectiveness requires evaluation;
smoke checks alone do not establish general reliability.

Review and validation:

- inspect the five files in `pi/agent/agents/` and four in `pi/agent/prompts/`;
- check frontmatter, template placeholders, whitespace, and an independent
  read-only review; these are static checks, not behavioral validation;
- smoke-test project-instruction inheritance, public-web research, blocked
  handoffs, review behavior, and a worker result with unavailable tests;
- use the backed-up, file-only publication procedure in
  `docs/operations/initialize-packages.md`; do not run the full apply script for
  this batch because it also installs packages and republishes unrelated assets.

Draft validation: YAML frontmatter, role/context fields, template arguments,
and `git diff --check` passed. The initial draft received an independent review;
the user's subsequent review restored useful reporting detail before approval.
All nine live agent/template files matched the pre-update baseline immediately
before publication. Missing-H1 style warnings reflect the existing prompt format.

Observed local publication and smoke checks:

- all nine files were backed up under
  `~/.config/pi_harness_setup/backups/20260926T042213Z-subagent-contracts/`,
  published, and byte-compared with the versioned sources;
- live subagent discovery reports the revised descriptions and fresh defaults;
- planner and worker returned the fixture's inherited project-context marker;
  planner left its file unchanged, and worker changed only the assigned file
  from `pending\n` to `ready\n` and reported the absent integration script as
  unavailable, not passed;
- scout made one read call, observed the missing required entry file, and
  returned its structured blocked handoff without further tool calls;
- researcher successfully fetched the specified IANA public source through its
  web tools and returned a cited answer;
- the independent reviewer found a missing explicit diff-review step in the
  publication runbook. The runbook now displays differences and requires typed
  confirmation before copying; the actual local publication had already checked
  all destinations against the pre-update Git baseline;
- the documented publication command passed isolated-HOME checks for approved
  copies, backups, cancellation without writes, untouched settings, and aborting
  before any copy when a destination is missing;
- final independent re-review (`2afe99bc`) reported `No findings.` and separately
  confirmed the fixture bytes and missing integration script. It did not claim
  broad workflow coverage or independently repeat the live publication.

Evidence: local subagent smoke run `fa9a8d0e-778a-45d6-899d-736d94458d98`;
raw runtime artifacts stay host-local. The worker fixture's inferred acceptance
was `review-required`, not a completed independent-review gate. A scout runtime
log also emitted a cmux resume-binding warning; cmux reconnect behavior was not
validated by this batch. Full workflow/eval coverage remains **Untested**.

Trust and rollback: public-web research must not transmit private repo contents
or access credentials/private services without explicit authorization. Read-only
roles return text rather than writing reports themselves. Before publication,
back up only the nine destination files under
`~/.config/pi_harness_setup/backups/<timestamp>-subagent-contracts/`. Roll back by
restoring those files from that backup, then reload Pi. Do not restore unrelated
settings or packages.

## Public Repository Release Batch 2026-08-31

Status: Executed on 2026-08-31

Affected surfaces: documentation, public presentation, onboarding, repository
metadata, and privacy.

Decision:

- turn the root README into a recruiter-friendly landing page without replacing
  the deeper operating and rebuild documentation;
- lead with the reason for choosing Pi: a small, inspectable runtime lets this
  repository own capability, authority, reproducibility, and rollback;
- show the architecture, selected capability owners, operating loop, tested
  evidence, and honest limits before the installation details;
- include a privacy-safe workspace capture and a repo-native architecture
  visual under `docs/assets/`;
- keep the human documentation index as the primary route into detailed guides,
  operations, decisions, research, and history;
- update GitHub description and topics after the local result passes review.

Trust and scope:

- do not commit the original capture because it contains a workstation name,
  home path, and unrelated project names;
- do not expose credentials, sessions, browser state, private network details,
  or host-local generated state;
- do not change runtime packages or architecture as part of this presentation
  pass;
- preserve the current uncommitted documentation information-architecture work
  and validate it as part of the same public release.

Validation:

- render the README at desktop and narrow widths and inspect the visual hierarchy;
- verify local Markdown links and image references across the tracked tree;
- parse versioned JSON and syntax-check the setup scripts;
- scan tracked content and the staged release for private paths and common secret
  patterns;
- review the final Git diff before committing and pushing.

Observed:

- the root README now leads with the control-oriented Pi rationale, architecture,
  capability ownership, operating loop, recorded proof, and honest untested
  boundary before routing readers into setup details;
- a privacy-safe real workspace capture and a repository-native architecture SVG
  live under `docs/assets/` with provenance notes;
- GitHub-style local renders passed visual review at 1440 px and 760 px widths;
- 113 local Markdown references resolve across 71 files, and the moved
  documentation contains no references to the retired manuals, runbooks,
  research, reviews, or trials paths;
- versioned JSON, Node, Bash, Zsh, SVG, and whitespace checks pass;
- redacted Gitleaks scans report no leaks in the public working tree or the full
  pre-release Git history;
- one historical absolute workstation path was replaced with a portable home-
  relative path;
- the public GitHub description and ten discovery topics now reflect the
  repository's architecture and operating model.

Rollback:

- revert the public-release commit; the underlying guides, operations, ADRs,
  reference notes, history, and versioned harness assets remain independently
  usable.

## Human-First Documentation IA Batch 2026-08-30

Status: Executed on 2026-08-30

Affected surfaces: documentation, onboarding, agent navigation, and bookkeeping.

Decision:

- organize documentation by reader intent: getting started, guides, operations,
  reference, decisions, and history;
- add a human-readable documentation index with short agent routing hints;
- keep ADR chronology under `docs/decisions/`;
- promote the active review gate to `docs/current-plan.md`;
- retain executed plans and trial logs under `docs/history/` as evidence;
- update internal links without changing the meaning of historical records.

Validation:

- all tracked Markdown links resolve after the move;
- no tracked documents remain in the old manuals, research, reviews, runbooks,
  or trials directories;
- README, CONTEXT, AGENTS, and the documentation index describe the same reader
  paths.

Observed:

- all documentation moved into the accepted reader-intent structure;
- local Markdown links and `docs/` path references resolve across 48 files;
- the previous manuals, runbooks, research, reviews, and trials directories are
  absent from the tracked documentation tree;
- ADR 0014 records the durable information-architecture decision.

## Current North Star

Build a reproducible personal Pi harness for:

- local laptop work,
- remote homelab work over private networking,
- phone interaction with durable sessions,
- observable agent runs,
- parallel workflows through worktrees and subagents,
- deterministic loops/evals owned by this repo,
- optional orchestrator-managed loops after the basics are stable.

## Current Shape

| Layer | Current State | Notes |
| --- | --- | --- |
| Base Pi | Use upstream Pi as documented base. | OMP remains a separate benchmark/trial lane, not the foundation. |
| Repo as source of truth | Active. | Config, decisions, runbooks, prompts, agents, and future scripts live here. |
| Package policy | Lean default accepted. | Keep normal sessions small; move orchestration and remote controls out of the default. |
| Safety | Underdefined. | Needs explicit package audit checklist and secret/log policy before autonomy increases. |
| Terminal/session interface | Native `cmux ssh homelab` is the primary Mac-to-homelab path over Tailscale/SSH. | Linux cmux-tui owns detachable PTYs/resources; native Mac projection replaces legacy CLI-relay assumptions. Remote tmux remains break-glass recovery. |
| Observability | Open TUI is the shared active UI/status owner. | Observability stays installed with extensions disabled; trace backend remains open. |
| Web research | `pi-web-access` installed. | Browser-cookie paths stay disabled unless deliberately enabled. |
| Code exploration | `pi-lens` installed. | Trial alone before any read/edit replacement package. |
| Read/edit replacement | Stock Pi first. | `pi-hashline-readmap` or `pi-readseek` later, one at a time. |
| Structured user decisions | Stock Pi UI prompts only. | `pi-ask-user` is a trial candidate for a model-callable `ask_user` tool and bundled decision-gating skill; not installed yet. |
| Plan mode | Existing/simple plan mode remains enabled globally. | Plannotator is a trial candidate if visual annotation matters. |
| Worktrees | Native Git worktrees own persistent PR lanes; `piwt` is an optional shell helper. | `pi-subagents` may own temporary child worktrees only for explicit parallel writer runs. |
| Subagents | `pi-subagents` installed as day-to-day delegation owner. | Bundled example `subagent` symlink was disabled to avoid duplicate tool ownership. |
| Orchestration | Remove the dynamic-workflows extension from the default. | Repo-owned routing, loops, and evals live under `automation/` and run explicitly. |
| Deterministic loops/evals | Repo-owned. | Build with Pi SDK/RPC/JSON mode; this is the evaluation truth. |
| Remote/mobile | Native cmux SSH on Mac; cmux iOS companion through the Mac; SSH/Mosh + tmux fallback. | Direct iOS-to-Linux remains `Untested`. `pi-phone` and Usher remain excluded. |
| Minimalism/taste | Ponytail remains in the default at `lite`. | Its bundled command skills are hidden from the default skill catalog. |
| Background commands | Add a focused background-task owner. | Pin `pi-background-tasks@0.6.0`; later releases add unrelated always-on orchestration. |
| Skills | Eight repo skills plus BTW's bundled skill. | `diagnose`, `caveman`, `grill-with-docs`, `handoff`, `teach`, `to-prd`, `to-issues`, and `zoom-out`. Pi Lens also injects four tool-specific guides that cannot be filtered without disabling or forking Pi Lens. BTW is the explicit package-skill exception; other package skills remain disabled. |
| Context/memory | `context-mode` is interesting. | Experimental until measured on real research tasks. |

## Surface Ownership

Pick one active owner per high-authority surface:

| Surface | First Owner | Trial Later | Avoid |
| --- | --- | --- | --- |
| Web/search/fetch | `pi-web-access` | `context-mode` fetch/index tools | Multiple web/MCP fetch stacks at once |
| Code exploration | `pi-lens` | semantic index package | Installing LSP/index/hashline bundles together first |
| Read/edit replacement | stock Pi | `pi-hashline-readmap` or `pi-readseek` | More than one read/edit override |
| Plan mode | bundled/simple plan mode | Plannotator | Two plan owners with different approval state |
| Structured user decisions | stock Pi UI prompts | `pi-ask-user` | Multiple tools or skills enforcing competing decision gates |
| Persistent PR worktrees | native Git CLI, optionally through `piwt` | a package only after a new compatibility review | Starting Pi before entering the real worktree |
| Temporary child worktrees | `pi-subagents` with explicit `worktree: true` | repo-owned automation later | Letting two orchestrators own branch cleanup |
| Human status | `pi-open-tui` | trace backend after review | Multiple footers/sidebars/cost widgets |
| Remote/mobile | Native `cmux ssh homelab` | Mosh transport and cmux iOS after separate validation | Public listeners, TUI nesting, or multiple promoted daily controllers |

## Teach Skill Trial 2026-09-01

Status: Accepted for source addition; user-scope apply pending

Affected surfaces: skills, subagents, code review, safety, and documentation.

Decision:

- add a manual `teach` skill to the shared skill shelf;
- keep it instruction-only with no scripts, packages, tools, or persistent
  workspace state;
- support two modes: simple high-level skim and maximum-context grounded review;
- make one teach unit a reviewable artifact: diff, plan, docs section, code
  path, subagent result, command output, or external doc;
- make disposable self-contained temp HTML the output primitive for both modes;
- include a cmux-friendly open flow: open local temp HTML with direct
  `file://`; only for remote cmux SSH, serve `/tmp/pi-teach` on remote loopback,
  open the HTTP URL with `cmux browser open`, and label bare loopback URLs as
  cmux-remote-browser-only;
- use subagents only as read-only evidence fanout in maximum-context mode; the
  parent conversation remains the teaching surface;
- keep implementation outside teach mode; if fixes are requested, switch to the
  normal one-writer implementation flow after the teach/review unit;
- start each artifact with `what I understand` / high-level system
  understanding, then narrow to objective and solution method;
- require diagrams whenever flow, ownership, state, relationships, or
  before/after behavior is easier to see than read;
- require explicit assumptions, failure modes, design critique, and one
  teach-back/review question per unit.

No second owner is introduced: `pi-subagents` still owns delegation,
`pi-lens` still owns code exploration, and `teach` only guides how the parent
explains and reviews work.

Trust and rollback:

- no executable skill assets were added;
- teach invocations may write one disposable temp HTML file, not repo docs or
  persistent learning state;
- remove `skills/teach/`, the `teach` profile entry, and the settings allowlist
  entry to roll back;
- restart Pi after applying because skill discovery is session-start behavior.

Smoke test:

- run `node scripts/apply-pi-setup.mjs` when ready to publish the skill to
  `~/.agents/skills`;
- restart Pi and confirm `/skill:teach simple <target>` loads the skill;
- run one simple pass on a small diff and one maximum-context pass on a doc/code
  path with read-only subagent fanout; confirm both produce temp HTML only and
  open in a cmux browser pane from a remote workspace.

Research: `docs/reference/2026-09-01-teach-skill-research.md`.

## Lean Default Batch 2026-08-03

Status: Executed at user scope

Default package owners:

- observability: `pi-observability`,
- web/search: `pi-web-access`,
- code exploration: `pi-lens`,
- persistent PR worktrees: native Git CLI with optional `piwt`,
- subagents and temporary child worktrees: `pi-subagents`,
- implementation taste: `@dietrichgebert/ponytail` at `lite`,
- background commands: `pi-background-tasks@0.6.0`.

Default non-package extensions:

- Pi's bundled plan mode,
- the cmux Pi lifecycle hook.

Remove from the default:

- `@quintinshaw/pi-dynamic-workflows`,
- `@malinamnam/pi-phone`,
- package-bundled skills and prompts that are not needed for normal tool operation.

Repo shape:

- `pi/agent/` and `pi/package-profiles/` are the reproducible source of truth.
- `scripts/apply-pi-setup.mjs` applies the profile to user-level Pi config on a fresh machine.
- `automation/` is reserved for explicit repo-owned routing, loops, and evals; nothing there loads into every Pi session.
- this repo intentionally has no active project-local `.pi/` package list, which
  prevents the user-level packages from loading twice while editing the harness.

Trust and rollback:

- Preserve unrelated global Pi settings and packages.
- Back up `~/.pi/agent/settings.json` before changing it.
- Pin the background-task package because its newer release adds an unrelated always-active multi-model workflow.
- Do not remove skills from `~/.agents/skills`; filter them only for Pi so other harnesses remain unaffected.

Validation:

- all six pinned user packages appear in `pi list`,
- `@season179/pi-worktree` is absent,
- dynamic workflows and Pi Phone are absent,
- the user package audit reports zero vulnerabilities,
- Pi sees six auto-invocable general skills, four Pi Lens guides, and the
  manual-only `zoom-out` skill,
- a fresh second apply completed without changing the selected package set.

## Native Worktree Correction 2026-08-04

Status: Accepted for immediate application

Affected surfaces: worktrees, subagents, safety, and documentation.

Decision:

- remove `@season179/pi-worktree` from the lean profile;
- use native persistent sibling worktrees for concurrent PR lanes;
- publish the optional `piwt <branch> [base]` zsh helper;
- keep one writer per PR worktree;
- allow `pi-subagents` to own temporary child worktrees only when an explicit
  parallel writer run uses `worktree: true`.

Reason: the package creates a real Git worktree but leaves Pi's logical
`ctx.cwd` at the original checkout and redirects only selected built-in tools.
Custom tools and child processes can therefore resolve cwd and artifacts
against the original checkout while parent file tools resolve against the
generated worktree.

Rollback: restore the previous profile/settings backup and re-add the pinned
package only after documenting which subagent workflows are prohibited.

Smoke test:

- apply the profile and confirm `pi list` omits `@season179/pi-worktree`;
- source `~/.config/pi_harness_setup/piwt.zsh`;
- create a test branch/worktree and confirm shell `pwd`, Pi cwd, and subagent
  cwd identify the same directory;
- remove the test worktree explicitly with Git.

## Ubuntu Homelab + tmux Rollout 2026-08-26

Status: Executed; Mac control-plane follow-up completed by ADR 0013 on 2026-08-27

Affected surfaces: remote/mobile, terminal/session, safety, package policy, and documentation.

Goal: reproduce the lean user-level Pi harness on the existing Ubuntu homelab
and run remote Pi sessions inside tmux over Tailscale and SSH. cmux remains the
Mac cockpit; tmux remains the remote persistence boundary.

Decisions proposed for review:

- reuse the current lean Pi profile on both hosts;
- keep credentials and Pi session files host-local and outside Git;
- clone the harness at `~/pi_harness_setup`, matching the requested top-level
  placement;
- install verified Node 24 LTS at user scope because the host's Node 18 cannot
  run the repository-pinned Pi `0.83.0`;
- install tmux as the only required new apt package; keep Mosh and Neovim
  optional;
- leave the working Tailscale configuration unchanged;
- superseded by ADR 0013: native cmux SSH is now the primary Mac control plane;
  ADR 0012 Remote tmux is fallback;
- add a narrow Ubuntu bootstrap script, runbook, ADR, and cross-links rather
  than forking the Pi package profile prematurely.

Human checkpoints:

- approve the plan and target checkout path;
- enter the sudo password or run the exact apt command in another terminal;
- complete Pi `/login` over interactive SSH without exposing credentials;
- approve the first cmux relay upload before the cmux cockpit smoke test.

Trust notes:

- never commit or copy `~/.pi/agent/auth.json`, API keys, browser state,
  session logs, or machine-generated npm state;
- verify the official Node SHA-256 checksum before extraction;
- do not use `curl | sh` bootstrap commands;
- stop on an unexpected remote checkout, checksum failure, package-audit
  policy finding, or install scope broader than this batch;
- cmux may write a versioned relay under `~/.cmux/bin` on first remote use.

Rollback:

- restore Pi assets from the apply script's timestamped backup;
- restore the previous `~/.tmux.conf`;
- remove only the user-scoped Node/Pi paths and rollout-created test sessions;
- do not alter or remove Tailscale, SSH configuration, credentials, or
  unrelated system packages.

Smoke tests:

- verify Node, npm, pinned Pi, tmux, package list, and npm audit;
- run a harmless authenticated Pi prompt;
- detach and reconnect to the same named tmux/Pi session;
- superseded by ADR 0012: validate cmux Remote tmux without installing the
  plain cmux SSH relay;
- defer Mosh and phone access unless tested explicitly.

Observed:

- `origin/main` commit `b8e30fe` cloned cleanly to `~/pi_harness_setup`;
- Node v24.20.0, npm 11.19.0, Pi 0.83.0, and tmux 3.4 installed;
- all six lean packages installed and npm audit reported zero vulnerabilities;
- ast-grep 0.45.2 and Pi Lens graph build passed on Linux;
- OAuth completed with host-local mode-0600 auth state;
- authenticated smoke returned `homelab-pi-ok`;
- the initial `pi-auth` session validated Pi-in-tmux; ADR 0012 now uses
  `pi-main` through cmux Remote tmux;
- no plain cmux relay is installed.

Superseded follow-up: ADR 0013 owns native cmux SSH validation. Remote tmux is
fallback; Mosh and phone access remain deferred.

Detailed staged plan: `docs/history/homelab-linux-rollout-plan.md`.

## cmux Remote tmux Cutover 2026-08-27

Status: Executed, then superseded by ADR 0013 on 2026-08-27

Affected surfaces: remote/mobile, terminal/session, UI, and safety.

Decision:

- make `cmux ssh-tmux homelab` the normal Mac attach path;
- retain the remote tmux server as the durability substrate because Remote
  tmux is a `tmux -CC` projection, not a tmux replacement;
- deprecate plain `cmux ssh ... --command 'tmux ...'` as a daily path;
- retain direct SSH/tmux only as break-glass recovery and diagnostics;
- do not install the plain cmux SSH relay as part of this cutover;
- keep phone access on SSH/Mosh + tmux.

Accepted beta limits:

- mirrors require manual reattach after cmux relaunch;
- cmux pane/window mutations change the real remote tmux layout;
- multi-line paste and resized historical scrollback have documented limits;
- focus/lifecycle rough edges remain possible while the feature is beta.

Trust and rollback:

- back up cmux app preferences before enabling the beta;
- no credential or session migration is involved;
- rollback is disabling Remote tmux and attaching to the unchanged tmux server
  through direct SSH.

Smoke test:

- enable Settings -> Beta Features -> Remote tmux;
- create a named `pi-main` session on the homelab;
- run `cmux ssh-tmux homelab` and verify workspace/tab/pane mapping;
- detach with `remote.tmux.detach` (not pane/tab close) and confirm the remote
  session remains alive;
- reattach the mirror and confirm Pi remains interactive;
- verify no plain cmux relay was installed.

Observed:

- enabled the Remote tmux app preference after backing up cmux UserDefaults;
- `cmux ssh-tmux homelab` mirrored `pi-main` into a native workspace;
- the mirror received the live Pi pane output from `~/pi_harness_setup`;
- `remote.tmux.detach` left Pi and the remote session alive;
- reattach restored the same session successfully;
- remote `~/.cmux` remained absent, confirming no plain SSH relay install;
- `--new-window` returned `method_not_found` on cmux 0.64.22, so the supported
  path for this setup omits that flag.

Decision record:
`docs/decisions/0012-adopt-cmux-remote-tmux-as-primary-homelab-control-plane.md`.

## cmux TUI Remote Thin-Client Pilot 2026-08-27

Status: Rejected after comparison; pilot removed

The Rust cmux TUI passed managed install, disconnect/reconnect, owner restart,
and concurrent-client tests. It was not promoted because it duplicated the
native cmux control surface, introduced a nested sidebar/keybinding model, and
lost native Feed, browser, notification, and iOS-companion integration.

The empty `agents-pilot` owner was stopped. Its managed binary and remote state
were removed. Historical evidence remains in
`docs/history/2026-08-27-cmux-tui-remote-pilot.md`.

## Native cmux SSH Cutover 2026-08-27

Status: Accepted and executed by ADR 0013

Affected surfaces: remote/mobile, terminal/session, UI, safety, and durability.

Decision:

- make `cmux ssh homelab` the single normal Mac attach path;
- let versioned `cmuxd-remote` own detachable Linux PTYs;
- retain native workspaces, panes, Feed, notifications, browser routing, and Mac
  shortcuts;
- keep Remote tmux and direct SSH/tmux only as break-glass recovery;
- retain both trial logs under `docs/history/`.

Validation:

- actual keepalive arguments matched documented values;
- remote carrier and local SSH failures reattached to the same remote PID;
- native remote notifications and homelab browser routing passed;
- a real Pi prompt returned `native-cmux-ssh-pi-ok` and retained the same PID
  after forced reconnect;
- disposable workspaces and helpers exited cleanly;
- tmux `pi-main` remained unchanged.

Remaining `Untested`: full native-app relaunch, Mac sleep/wake, Mosh, remote
reboot, and iOS.

Decision: `docs/decisions/0013-adopt-native-cmux-ssh-as-primary-homelab-control-plane.md`.
Runbook: `docs/guides/cmux-ssh-remote.md`.
Execution log: `docs/history/2026-08-27-native-cmux-ssh-pilot.md`.

## cmux 0.65.1 Coordinated Upgrade — 2026-10-14

Status: Executed with user-approved checkpointing and private rollback backups.

Mac 0.65.1 (110) and its matching Linux cmux-tui helper are installed. Fresh
native SSH, terminal I/O, public browsing, HTTP Linux-origin versus same-port
Mac-decoy checks, origin-loss failure, and OSC notifications passed. Disposable
test resources were cleaned up; old durable session owners remain preserved.

The October 9 rollback to 0.64.25 is historical, not the current version.
Manual native evidence does **not** validate the separate automated acceptance
runner or produce its baseline/candidate/post-install receipts. Its native
execution remains Untested. No assertions or backend guards were weakened.

The October 15 batch validated Linux session-API delivery instead of repairing
the legacy `cmux` wrapper. Open: automatic Pi hooks, full app quit/crash cleanup,
reconnect/sleep-wake on this release, and broader browser HTTPS/WebSocket cases.
Keep auto-updates disabled until a separately reviewed upgrade; do not retire
old session owners without accounting for their dependents and recovery paths.

Execution: `docs/operations/cmux-upgrade-0.65.1.md`.
Historical rollback: `docs/operations/cmux-rollback.md`.

## cmux Setup Batch

Status: Executed; remote-control portion superseded by ADR 0013

Goal: make cmux the Mac-native visual interface for local and remote work.

Candidate contents:

- install or repair cmux cask/CLI,
- back up and merge `~/.config/cmux/cmux.json`,
- add Ghostty rendering defaults,
- add tmux mouse/QOL defaults,
- configure Vim-style pane navigation chords in cmux and tmux,
- install local Pi cmux hook,
- install tmux, mosh, and Neovim,
- verify local cmux config,
- validate native `cmux ssh homelab` as the primary Mac control plane,
- retain `cmux ssh-tmux homelab` only as fallback,
- defer cmux iOS beta until Mac + Tailscale path is stable.

Trust notes:

- cmux is a native macOS app with CLI/socket automation authority.
- Project `.cmux/cmux.json` actions are executable and should be reviewed before trust.
- Native `cmux ssh` installs a manifest-verified helper under remote
  `~/.cmux/bin`; Remote tmux uses SSH control mode instead.
- Phone notifications may send notification text through cmux/Apple push unless hidden-content mode is enabled.

Rollback:

- uninstall cask,
- restore previous `~/.config/cmux/cmux.json`,
- restore previous `~/.config/ghostty/config`,
- restore previous `~/.tmux.conf`.

Executed locally:

- cmux app found at `/Applications/cmux.app`.
- cmux CLI linked to `/opt/homebrew/bin/cmux`.
- Applied repo templates to `~/.config/cmux/cmux.json`, `~/.config/ghostty/config`, and `~/.tmux.conf`.
- Installed `tmux`, `mosh`, and `neovim`.
- Installed cmux Pi hook at `~/.pi/agent/extensions/cmux-session.ts`.
- Validated `cmux config check`, tmux smoke session, and Pi smoke response.

Pending:

- remote Pi lifecycle/feed/notification integration beyond terminal mirroring;
- optional cmux iOS beta after Tailscale Mac-phone path is stable.

## Hunk Review UI Batch 2026-08-27

Status: Accepted and executed locally; isolated Ubuntu bootstrap validated on 2026-08-29

Affected surfaces: UI, code review, and safety.

Decision:

- adopt Hunk as an opt-in terminal review UI for working trees and commits;
  `0.20.0` is the validated version;
- keep Git as source control and stock Pi plus `pi-lens` as code-review owners;
- use Hunk's bundled skill only when a human has opened a Hunk review session;
- do not add the skill to Pi's ambient catalog or replace the global Git pager;
- install from Homebrew core on macOS and pinned `hunkdiff` npm on the Ubuntu
  user-scoped Node runtime.

Fit: Hunk adds a human-visible full-changeset stream and spatial agent comments
without registering Pi tools, prompts, or extensions during normal sessions.
It therefore complements rather than duplicates the current high-authority
owners.

Trust and rollback:

- Hunk has local repository read access and uses a loopback session daemon for
  agent interaction;
- STML remains experimental and disabled;
- uninstall with `brew uninstall hunk` on macOS or the managed-link cleanup in
  `docs/guides/hunk.md` on Ubuntu;
- do not use `hunk update`; review Homebrew upgrades and change the pinned Ubuntu
  package through this repository.

Smoke test:

- `hunk --version` reports `0.20.0`;
- `hunk --help` succeeds;
- `hunk diff` opens the current working-tree review;
- `hunk skill path` locates the version-matched agent skill;
- the full bootstrap passed in an isolated homelab Ubuntu `HOME`, reporting the
  pinned Node, Pi, Hunk, and tmux versions without changing the live runtime.

Runbook: `docs/guides/hunk.md`.

## Candidate Build Batch 1

Status: Accepted for initialization on 2026-08-03

Goal: create the boring substrate before adding autonomy.

Candidate contents:

- package profile manifest shape,
- package audit checklist,
- rollback convention,
- secret/log policy,
- cmux/tmux/Tailscale terminal interface notes,
- one local observability/status trial,
- `pi-web-access` trial config with browser cookies disabled.

Open gates:

- choose first observability/status package,
- decide how cmux and tmux divide responsibility,
- define package install/pin/rollback format,
- define where machine-local secrets live.

## Candidate Build Batch 2

Status: Partially accepted for initialization on 2026-08-03

Goal: add code exploration and safe parallel workspace behavior.

Candidate contents:

- `pi-lens` trial,
- one manual worktree package trial,
- `pi-subagents` trial,
- first deterministic RPC/SDK eval skeleton,
- Ponytail implementation/review profile trial.

Open gates:

- choose manual worktree owner,
- decide subagent caps and tool inheritance rules,
- choose a small real repo/task set for eval comparison,
- decide Ponytail default level and when it is off.

## Candidate Build Batch 3

Status: Superseded by the lean-default batch on 2026-08-03

Historical goal: add richer orchestration and remote/mobile surfaces. These
items are no longer approved defaults; retain them as research history only.

Candidate contents:

- one plan-mode owner trial,
- `@quintinshaw/pi-dynamic-workflows` trial with trigger off and hard caps,
- one remote/mobile surface over Tailscale,
- `context-mode` before/after measurement,
- optional Usher comparison if the goal becomes cross-agent remote control.

Open gates:

- finish Batch 1 and Batch 2,
- write remote threat model,
- define fanout budgets and workflow artifact storage,
- decide what measurements make `context-mode` worth keeping.

## Initialization Batch 2026-08-03

Status: Executed locally on 2026-08-03

Install scope: project-local package profile where supported.

Runtime:

- Upgrade global Pi CLI to `@earendil-works/pi-coding-agent@0.83.0`.

Selected package installs:

- `pi-observability`
- `pi-web-access`
- `pi-lens`
- `@season179/pi-worktree`
- `pi-subagents`
- `@quintinshaw/pi-dynamic-workflows`
- `@dietrichgebert/ponytail`
- `@malinamnam/pi-phone`

Explicit exclusions:

- Usher,
- OMP,
- `context-mode`,
- Plannotator,
- hashline/read replacement packages,
- extra sidebar/status packages.

Guardrails:

- Dynamic workflows trigger is disabled after install.
- Dynamic workflows defaults are capped: concurrency 4, retry 1, timeout 30 minutes per agent, token budget 200k.
- Ponytail defaults to `lite`.
- `pi-phone` is only for private Tailscale/local trial.
- Remote/mobile still has one active controller rule.

Validation:

- Pi CLI upgraded to `0.83.0`.
- All eight selected project-local packages installed.
- `npm audit --prefix .pi/npm --omit dev` found zero vulnerabilities.
- Pi loads the repo and returns `harness-smoke-ok` in non-interactive mode.
- `ast-grep 0.45.0` and `pi-lens build-graph` both run.

Local machine adjustment:

- Disabled Pi's bundled example `subagent` symlink at `~/.pi/agent/extensions/subagent`.
- Reversible copy lives at `~/.pi/agent/extensions.disabled/subagent.bundled-example.disabled-20260803`.

## Accumulated Ideas

| Idea | Status | Notes |
| --- | --- | --- |
| Use upstream Pi as base | Decided | OMP is benchmark/trial lane. |
| Package profiles | Decided | `base`, `research`, `parallel`, `remote`, `experimental`. |
| Review gate before build | Decided | This document is the gate. |
| cmux as interface | Decided | ADR 0013 adopts native `cmux ssh homelab`; Remote tmux is fallback and the TUI pilot is removed. |
| Vim-style TUI navigation | Trial | Learn `hjkl`, search, copy mode, and pane movement while keeping mouse/QOL defaults. |
| Web search | Leaning | `pi-web-access` first. |
| Advanced code exploration | Leaning | `pi-lens` first. |
| Worktrees | Decided | Native Git worktrees own persistent PR lanes; `piwt` is the optional convenience function. |
| Subagents | Initialized | `pi-subagents` owns the `subagent` tool; bundled example disabled. |
| Agent contracts | Decided | The September contract update covers all five user-scoped roles: flexible methods, explicit handoffs, inherited project context, and task-specific briefs. Bash-enabled read-only roles remain instruction-constrained, not sandboxed. Broader deterministic evals remain pending. |
| Deterministic loops | Decided | Repo-owned SDK/RPC/JSON harness. |
| Orchestrator loops | Rejected from default | Build explicit routing and eval runners under `automation/` when repeated work justifies them. |
| Remote phone access | Deferred | cmux iOS pairs with the Mac and may view native SSH workspaces; keep Tailscale + SSH/Mosh + tmux as fallback until tested. |
| context-mode | Open | Debate with measurement. |
| Ponytail | Initialized | Default is `lite`; use `off` for broad research sessions if needed. |
| Teach skill | Trial | Manual instruction-only teaching/review skill with simple and maximum-context modes; each run emits one disposable temp HTML artifact, starts zoomed-out, and uses diagrams heavily; parent teaches while subagents gather read-only evidence in max mode. |
| `pi-ask-user` | Trial | Candidate UI/decision-gating owner. Catalog version observed: `0.13.1`; extension + bundled skill, zero runtime dependencies, install with `pi install --local npm:pi-ask-user` after source review. Smoke-test searchable selection, freeform/cancel, and print/RPC fallback; use inline mode around terminal images. |

## Agent Archetype Iteration 2026-08-03

Status: Historical trial; superseded by the Subagent Contract Update above. The deterministic eval matrix remains pending.

Affected surfaces: subagents, safety, orchestration, and observability.

Trial contents:

- keep `researcher`, `scout`, and `reviewer` as stable user-scoped primitives;
- add `acceptanceRole: read-only` and `completionGuard: false` because all three retain inspection-only `bash`;
- inherit trusted project instructions while keeping fresh child conversation context;
- give each role an explicit trajectory and stop behavior;
- persist large outputs through the parent/runtime `output` contract rather than conflicting child write instructions;
- use project `AGENTS.md` and task contracts for normal specialization;
- reserve same-name project agent definitions for deliberate full shadowing, or use a distinct role name when specialization is substantial;
- validate with the deterministic matrix in `docs/reference/2026-08-03-agent-archetype-trajectories.md` before applying stronger global budgets.

No second owner is introduced: `pi-subagents` remains the conversational delegation owner and `automation/` remains the deterministic evaluation owner.

Rollback:

- restore the previous three files under `pi/agent/agents/`;
- re-run the apply script only after prompt evals pass.

## References

- Agent archetype trajectories: `docs/reference/2026-08-03-agent-archetype-trajectories.md`
- Package shortlist: `docs/reference/2026-08-02-pi-package-shortlist.md`
- Package policy: `docs/decisions/0005-package-adoption-policy.md`
- Initial shortlist decision: `docs/decisions/0006-initial-package-shortlist.md`
- Remote/mobile decision: `docs/decisions/0002-local-homelab-mobile-operating-model.md`
- Subagents, phone, Ponytail, maturity review: `docs/reference/2026-08-03-subagents-phone-ponytail-maturity.md`
