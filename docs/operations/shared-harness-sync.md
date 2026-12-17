# Publish and recover the shared harness

Publish independently on each target. Git alone does not change a Pi session. See the [release evidence](../history/2026-12-16-portable-pi-acceptance.md) for tested publications, the headless CLI exit limitation and outstanding phone checks. Keep host receipts local. Older [publication records](https://github.com/Hong-yiii/pi_harness_setup/blob/c37fcd2/docs/operations/shared-harness-sync.md)
describe earlier releases.

## Runtime migration

Review the target OS, architecture, Pi launcher, existing custom packages,
project trust, available disk space and active jobs. Use the same reviewed
commit per target. Keep the previous runtime and a private filesystem
snapshot of settings, extension packages and managed files. Avoid cold
replacing files under an active job. Use a fresh session for acceptance after
publication. To keep an existing conversation, follow
[Refresh Pi through the T3 API](refresh-pi-via-t3.md) once the owner requests
a refresh and the session is idle. A successful loader check leaves running
sessions unchanged.

Use Node 22.19 or later and the npm installation of Pi 1.10.0. For a new
prefix install with lifecycle scripts disabled, then expose its direct binary
in the same PATH T3 uses. Preserve existing parent provider, model and
thinking choices. New installs use the native Astra catalog. Do not copy
live homes, logins, SSH state, sessions, browser data or machine paths.

An existing account can select `openai-codex/gpt-6.3-astra` and high thinking
in Pi after checking native catalog availability and the account login.
Keep this separate from apply. A resumed session retains its own selection.

## Sync the source after merge

Confirm the PR is merged into the expected repository and branch, and record the merge SHA. Do not publish a candidate branch as merged `main`. On each authorized host verify the checkout's origin, branch, worktree status and active jobs. Only pull a **clean `main`** that can fast-forward: `git pull --ff-only origin main`. Verify the resulting HEAD against the accepted merge; if `main` has advanced beyond it, review those changes before publication.

Leave dirty, detached, divergent or in-use checkouts alone. For a missing or unsuitable checkout, use a separate clean clone in an unused path rather than switching branches, stashing, resetting or deleting local work. A staged source archive is not a Git checkout. On an account with active work, defer live profile changes; do not reload or restart sessions. A documentation-only merge with a clean `--check` needs no apply.

## Validate and apply

Use the **account, PATH and environment that actually launch Pi**. The only
managed agent directory is `~/.pi/agent`. When `XDG_CONFIG_HOME` is set,
[Web Access 0.48.0](https://github.com/nicobailon/pi-web-access/blob/896d75bec55e316726db287a870eb166c4e3f40c/utils.ts#L11-L36)
otherwise reads an XDG or legacy file instead. To use this profile with XDG,
set `PI_CODING_AGENT_DIR` to the absolute `$HOME/.pi/agent` **in the launcher**
(for a shell: `export PI_CODING_AGENT_DIR="$HOME/.pi/agent"`). Setting it only
for the check does not configure T3. If a different Pi directory is intentional,
stop. Apply and the loader reject conflicting environments without changing
XDG, legacy files or services. With neither variable set, Web Access prefers
the managed file once it exists.

Inspect drift from the checkout. Exit 1 **with `DRIFT:`** means a managed
difference. An exception is not a drift report; investigate it before applying.

```bash
pi --version
node scripts/apply-pi-setup.mjs --check
```

Review every PACKAGE, COMPAT, HOST, ASSET and RETIRE entry. An ASSET change
to `settings.json` can drop a legacy npm declaration, including disabled or
active `pi-observability`. Apply backs up the previous settings and does not
uninstall the package or clear its data. Fresh installs skip it entirely.
`--assets-only` refuses unresolved package,
host-link or peer drift. Existing managed entry points, even edited ones,
move intact under the private backup's `retired/` tree. These are the five
former shared skill entry files, the Pi terminal session hook and two browser
client files. Extra notes, profiles, services and socket settings stay in
place. Symlinks at managed destinations require separate review. Hosts
sharing the skills directory with other agents lose those skill entry points
there too. Review unrelated overrides and any separate copies manually.

```bash
node scripts/apply-pi-setup.mjs
node scripts/apply-pi-setup.mjs --check
agent="$HOME/.pi/agent"
deps="$agent/npm/node_modules"
PI_OFFLINE=1 node scripts/check-pi-host-peers.mjs "$(command -v pi)" "$deps" "$agent"
node scripts/check-pi-children.mjs "$deps"
```

The loader finds Pi's npm manifest from either direct CLI (`dist/cli.js` or
`dist/bundle/cli.js`). For a forwarding script, pass the reviewed npm package
root instead. `--check` inspects disk state only. The loader executes the
reviewed extensions in this environment, checks their tool registrations and
rejects a non-allowed search provider. It does not certify a differently
launched service, a running session or a particular project's extra resources.
The child command creates a disposable home and project, loads the reviewed
npm modules and uses synthetic model streams. The empty extension warning
for local roles is intentional. No child requires a separate provider extension.

The initial five role probes request `kimi-coding/k3.1-pro` with Pi thinking `medium`,
the intended tools, no personal skills and rejection of a bare completion.
The probe reads `high` from the managed effort map without sending an API
request. A near-match ID must fail before a child starts. Preflight checks
model and role authority. Exact session paths and equality of runtime and
preflight digests are outside this check.

The worker then returns the same fenced report twice in a temporary Git
repository. Both ledgers must pass the child's `evidence:no-staged-files`
claim. The separate host `no-staged-files` check must pass with a clean
index and be the sole failure after staging `label.txt`. A skipped check
cannot pass this test. The released package can skip that check when Git
status is unavailable. Review the actual ledger and diff on real work.

The async probes require two overlapping scouts, then a chain with a scout
followed by two overlapping workers. Check attested readers and checked
writers. The workers write different contents to the same relative path in
separate native Git worktrees. The probe checks both patches against the
unchanged source, applies one and verifies its contents. These are alternatives,
not a combined merge. This uses synthetic providers, not authenticated Kimi.

For a clean rehearsal, use a disposable HOME and a clean environment for
all commands above. Keep PATH pointing at the selected runtime. No login is
needed. Run apply twice and require no second write. Run the tests from
the repository root with `node --test tests/*.test.mjs tests/cmux/*.test.mjs`.
The legacy tests cover retained fixtures only.

## Acceptance on each target

In a fresh T3 Pi thread verify the working directory, model, selected skills,
role list, scoped scout and researcher, failed override, reviewer evidence
and a disposable single-writer task. Use an innocuous public query to check
the actual provider and inspect the original source. Verify a distinct Codex
search and each requested UI surface individually. Check preview then inline
rendering on desktop and phone. Record blockers separately. Live inference
can consume quota and requires local login. See [mobile](../guides/mobile-access.md).

## T3 cutover

After merge, publish the reviewed SHA on the Mac, the active development
host and the homelab. The [December rollout](../history/2026-12-17-t3-rollout.md)
used Lightsail in place of the original X1. Verify the actual account,
Pi login, `t3-orchestration` discovery, and target projects in fresh sessions.
Keep active jobs on their existing sessions. No T3 source patch is required
by this profile. The Pi installer doesn't link machines or set permissions.

1. On these trusted machines only, review [Full Access](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/permission-modes.md)
   for the intended T3 threads and links. Check project overrides. This permits
   commands and edits without prompts as the host account. A less permissive
   parent or link narrows delegated access. Don't change unrelated projects.
2. Privately confirm each pair via **Settings → Environments → Linked environments
   → Link**. Use the reverse-link option too. Verify all six directed routes
   by checking access and expiry with `t3_environment_links` on each source.
   Confirm each destination with `t3_environment_read`. Links don't chain.
   Never paste codes in chat.
3. Per direction use a small, non-mutating check of the destination account,
   project and agreed SHA. Require returned evidence. Run the nested check
   below on the development host. Check independent local Codex research
   too. Don't exercise persistent services or load the homelab for a smoke
   test. Record unavailable capabilities as blockers, not as passes.
4. If access needs reversal, revoke only the new links on the receiving hosts
   and restore previous T3 modes. Recover managed files separately below.

### Nested delegation check

Start a **fresh Mac T3 Pi thread** after publication. Choose a disposable Git
project on the linked development host with a clean commit, a documented
local test and no shared dependencies. Record its SHA and starting status. A T3
worktree may have a different path: compare `git rev-parse --path-format=absolute --git-common-dir`
and `git rev-parse HEAD` with the intended repository and revision.

> Delegate to Pi/Astra on the confirmed development host and project. Verify
> the host, account, repository and supplied SHA first. You may use local
> Kimi subagents. Run two scouts in one async batch to identify the test
> command and the expected output independently. Then launch two workers
> in one isolated batch to add `left.txt` containing `left` and `right.txt`
> containing `right`, one file per worker. Return both scout observations,
> run IDs, evidence of overlap, acceptance results and retrievable patches.
> No commits, pushes, installs or changes outside the disposable project.

On T3 0.1.16 the linked call rejected `isolation: "worktree"`. Keep the
linked Pi coordinator read-only and isolate the native writers instead.
Use one `subagent` call with `async: true`, `worktree: true` and `chain`
containing two `parallel` steps (scouts, then workers). Give each leaf only
`agent` and `task`. Omit `label` for compatibility with the tested rollout.
[PR #32](https://github.com/Hong-yiii/pi_harness_setup/pull/32) allows a
nonblank display label on the whole launch, not on individual parallel leaves.

Require native completion to wake the parent. A [linked task](../history/2026-12-17-live-evals.md#linked-delegation)
returned `completed` with only the chain ID. Verify the four results and
that the source stayed clean. Inspect both patches, apply them together in
an unused disposable checkout at the recorded SHA, check both files and run
its tests. A model listing, a successful login or a synthetic run cannot
substitute for that evidence.

## Rollback

Stop new launches and preserve the private recovery directory printed by
apply, including failed receipts. Compare the receipt's before/after hashes
with current files. Preserve intervening edits and restore matching original
files from `files/`, moving newly created managed files aside. Restore
`retired/` paths only after checking the target is absent. For package
changes restore the complete matching npm snapshot and previous compatibility
directory together, retaining symlinks. If originally absent, set the new
tree aside. Restore the previous plan-mode link and runtime selector if
changed. Recheck against the corresponding earlier source revision in a new
process. Never roll back private credentials, services or network settings
through this procedure.
