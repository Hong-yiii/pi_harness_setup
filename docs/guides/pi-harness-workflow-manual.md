# Daily work in T3 Code with Pi

## Start a T3 Code thread

1. Choose the environment where the files and tools live. Select the project
   and a real Git worktree. Give independent writers separate worktrees.
2. Start a Pi thread. Check `pwd`, `git status --short --branch` and the
   existing diff. Read the project's `AGENTS.md` and nearby context docs.
3. Ask Pi to work directly or use `/plan` first for risky changes. Review the
   diff and checks in the same thread. For an inline HTML report, the parent
   uses [T3 preview and render](../../skills/teach/references/artifact-delivery.md).

T3 Code replaces the **deprecated cmux workflow** ([ADR 0017](../decisions/0017-t3-daily.md)).
You don't need a second machine, a terminal multiplexer or a phone to start.

## Pi subagents

No slash command is needed. “Fix the missing template and test the packed
CLI” should stay direct. In the [first trial](../history/2026-12-17-delegation-trial.md),
just waiting for that worker took longer than fixing and testing it directly.
For a broad migration, split independent components across workers with their
own tests. Give long investigations to readers who can return exact evidence.
The parent reviews the changes and checks gaps and integration, not every
command again. Say “don't delegate” to keep work with the parent. Reassess
after about ten tool steps without delegation; this isn't a turn limit.

Use `subagent({agent, task})` for one [Kimi](kimi.md) leaf on the current
Pi host. Each starts fresh: include goal, scope, constraints, evidence and when
to stop. Leaves don't inherit skills or delegate. For a full session on the
same host or another machine, use [T3 orchestration](../../skills/t3-orchestration/SKILL.md).
A T3 Pi child can itself fan out when the brief allows it.

For parallel work use **one** `subagent({tasks: [{agent, task}, …], async: true})`,
not simultaneous foreground calls. Use `chain` for ordered steps. A later
single step can omit `task` to receive `{previous}`. Continue independent work
until native completion. Use `action: "status"` with the run ID for recovery,
not polling; `action: "stop"` cancels. Check each child, not just the receipt.

| Role | Evidence to check before advancing |
| --- | --- |
| scout | Inspected source ranges and entry point |
| researcher | Primary URLs, contradictions and unanswered questions |
| planner | Ordered changes, decision points and checks |
| worker | Actual diff against starting state, changed paths and tests |
| reviewer | Severity, findings or explicit no findings, scope and gaps |

The read-only roles can read and search files, but have no shell. Only the
researcher adds web tools. Only the worker gets edit, write and bash. Record
the starting diff. A single foreground worker can edit the current checkout
alone. Async workers and batches containing workers use native Git worktrees
per child. Start clean, including untracked files. A worktree is not a sandbox:
`node_modules` may link to the original. Don't install into a shared link.
Changes return as patches or retained commits, not automatic merges. Later
chain steps get text, not earlier worktree edits. Inspect and integrate the
changes before asking a reviewer to check the actual diff against the brief.

Use `/scout-and-plan` to stop at a plan. `/implement` and
`/implement-and-review` use scouts and planners only where questions remain.
The latter requires independent review of the actual changes.
A read-only attestation is self-reported. Checked worker acceptance adds
structural checks, including a staged-index guard **when Git status is available**.
A missing-report rejection alone does not demonstrate that guard. Neither
level proves correctness. Inspect failed or incomplete reports and stop
dependent work.

## Find existing work

Look on the machine and account **where the agent ran**, not necessarily
where the application is deployed. A Git folder, a registered T3 project and
an imported conversation are three different things.

| Symptom | Next step |
| --- | --- |
| T3 offers to clone a repo that already exists | Cancel **Add to another machine**. Choose **Add Project → destination environment → Local folder** and select the existing checkout. Verify the path and branch. |
| The project opens but old conversations are missing | Check **Settled** and thread search on the original environment. Signing in to a provider doesn't import its sessions. |
| The original host has native Pi sessions | Enable Pi under **Add more agents**, select that environment in **Settings → Projects → Import projects and their threads**, then use **Review all**. Open an expected conversation to verify it. |
| You only want to read the thread on your phone | Connect to the original host. No clone, import or thread move is needed. |

[T3 Code v0.1.16 import](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/welcome-page.md#projects-and-conversation-import)
is best-effort. It looks for conversations active in the last 30 days and
keeps up to 200 visible messages, without tool activity or attachments.
Projects with fewer than three conversations may not be preselected. Keep
originals local. Recheck the diff and tests before continuing imported work.

## Delegation between machines

The [December rollout](../history/2026-12-17-t3-rollout.md) verified all six
link directions and Mac-originated Codex tasks on both Linux hosts. In a
[live nested check](../history/2026-12-17-live-evals.md#linked-delegation),
T3 reported completion before returning any Kimi results. Check the child
reports and patches, not just the task status. Moving a thread between
machines remains **Untested**.
These steps follow T3 Code's
[linked environments documentation](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/remote-access.md#link-another-environment)
and the [Pi delegation policy](../../pi/agent/AGENTS.md).

**Start on another machine** if the whole task belongs there. Select the
Ubuntu environment in T3 Code, open the project there and start Pi. Its Kimi
subagents use that checkout. [Publish the profile](../operations/shared-harness-sync.md)
and authenticate on that host separately. Selecting a host in your client
doesn't grant an agent on the Mac permission to delegate to it.

![Example pair: client access and the two directional links are separate.](../assets/pi-harness-architecture.svg)

**Delegate work** to keep the parent here. After [operator setup](../operations/shared-harness-sync.md#t3-cutover),
Pi can choose any already trusted direct destination. Prefer x1-dev for Linux
checks, long jobs and heavy builds; Mac for interactive or macOS work; homelab
only for required CUDA or resident services, not spare compute. During the
temporary Lightsail deployment, x1-dev denotes the cloud development role,
not the original guest. Confirm the actual destination before dispatch.

1. Use `t3_environment_links` and confirm the destination project. Check load
   before substantial work. Don't assume the target has the parent's edits.
2. Use `orchestrator_capabilities` and `delegate_task` with the same environment
   and explicit runnable driver/provider pair. Omit the environment for both
   local calls. T3 owns actual access. Use isolated worktrees for independent
   writers. Include authorization for further delegation and Git as appropriate.
3. Follow T3's next instruction; don't poll. Check the actual host, revision,
   results and returned changes. Stop dependent work on mismatches.

> On x1-dev, check that the clean checkout matches the supplied SHA. Ask two
> local Kimi scouts to trace the test entry points in parallel. Run the Linux
> tests there and report the revision, observations, commands and failures.
> Don't change system packages, commit or push.

**Move the thread** if you want to continue the same work elsewhere. Finish
or stop children, review the files that will travel, then choose
[Continue on another machine](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/remote-access.md#continue-a-thread-on-another-machine)
on the idle thread. Confirm the destination. T3 moves the conversation and
Git work, including uncommitted edits, to a new worktree. The source becomes
read-only. Ignored files and live child threads stay behind. Verify the
branch, diff and tools on arrival before resuming.

## Research and UI specialists

Use `/research` for a focused question. For example, inspect a release's
API docs through Pi. If the compatibility risk warrants independent evidence,
give Codex native search a different question about affected client reports,
including the URLs already checked. Collapse mirrored sources. Do not repeat
queries on both services. `/deep-research` retains notes. `/skill:teach` is
manual and disposable. Both use the [inline recipe](../../skills/teach/references/artifact-delivery.md).

Codex native search can start alongside Pi researchers; there is no gap
prerequisite or title tag. Use the same [orchestration skill](../../skills/t3-orchestration/SKILL.md)
for review, implementation or UI work. Give the target, allowable actions,
evidence and stopping point. A browser isn't proof of native desktop control.
Report unavailable access; don't silently switch providers or controllers.

For an existing T3 tab, keep the interaction in its owning thread. For an
independent test, have the delegate open and close its own incognito tab.
[Passing a tab ID alone didn't work](../history/2026-12-17-live-evals.md#computer-use).
For native Mac input, target a supported app, verify the change and restore
any disposable UI. Neither Linux server had native desktop tools.

On Linux, `preview_status` can report availability before Chrome starts. If
`preview_open` fails, run `t3 browser setup` **without sudo** as the T3 user
first. It lists missing libraries, fonts or sandbox policy. Have the host
administrator verify the binary, Chrome, base directory and proposed system
changes before applying setup. Don't run the T3 server as root or turn off
sandboxing. Verify a button click and a changed snapshot as the normal user.
Keep a before/after inventory for rollback: remove only newly added, unused
packages or policy after checking for other consumers.

### Take over a server tab

T3 0.1.16 streams the browser running on the selected host to the **Browser**
panel. You don't need a Linux desktop, GPU, VNC or a forwarded debugging port.
A Mac-local tab is different. If a delegate opened the server tab, open the
**delegate's thread** on that host; don't send the tab ID to another agent.

1. Ask the owning agent to show the server tab and **stop all browser work**
   until you explicitly resume it. No recording, snapshots or polling during
   sign-in. Check the host, browser profile and destination yourself.
2. Choose **Take control** in T3's toolbar. Wait for **You have control**.
   Sign in or do the manual step there, not in chat. Don't share secrets,
   recovery codes or login URLs. If the site opens another tab, check which
   tab you're controlling before continuing.
3. Once sensitive fields and codes are off screen, choose **Release control**.
   Tell the agent which tab and what action is now allowed. Release alone isn't
   consent: a viewer disconnect can also release control. The agent checks
   ownership and takes a fresh snapshot of the intended safe page before acting.

**Taking control gates input, not visibility.** T3 still permits observation.
Use a dedicated, minimally privileged account/profile if appropriate. Incognito
is for temporary work, not a guarantee of isolation from other viewers or
agents. Don't use a shared tab if the page must stay private. A browser sign-in
doesn't sign the host CLI in unless its own login flow completes.

If the panel says **Read-only**, check whether the paired client has **Control
previews** on that host. If it says **Another viewer has control**, have that
viewer release it. Changing agent Full Access isn't a substitute.

#### No-login handoff drill

Ask the agent in the intended host thread to use the
[practice fixture](../../tests/fixtures/t3-browser-handoff.js):

- Check `preview_status`, open a fresh blank incognito server tab with
  `reuseExistingTab: false`, and pass the file text as the `preview_evaluate`
  expression only in that tab. Record its ID, random marker and initial
  `control.generation` privately. Show the tab and **end the turn**.
- You take control, click **Mark my turn complete** once, release control
  and reply `released`. Don't click **Confirm agent input**.
- Check the same tab's status. Require the original agent to own it again and
  the generation to have advanced by at least two. Verify the marker and
  **Confirm agent input** in a fresh snapshot. Click it with `preview_act`,
  verify **Second click received** on the same marker, then close the test tab.
  Stop on mismatch. Two clicks by the agent alone don't prove a handoff.

Stay on the practice page during the drill. Navigating away or reloading can
clear it. [The homelab check](../history/2026-12-17-live-evals.md#computer-use)
confirmed return of control but not the final click on the original page.

## Current Lean Profile

The reusable profile is in `pi/package-profiles/lean-default.json`. The older
`initial-local.json` and its `pi/user-config/workflows-settings.json` template
are deprecated historical records. Neither is applied. The current profile
excludes the old workflow, phone, worktree and Observability packages.

Installed user-level packages:

- `pi-open-tui@0.3.11`: Pi terminal status only; T3 Code owns the thread.
- `awesome-pi-themes@1.2.19`: neon-sakura only; companion extensions disabled.
- `pi-btw@0.8.0`: side questions and its bundled skill; prefer `/btw:ask`.
- `pi-web-access`: web search and fetch surface.
- `pi-lens`: code exploration and graph/index trial.
- `pi-subagents`: day-to-day subagent owner.
- `@dietrichgebert/ponytail`: implementation/review taste layer.
- `pi-background-tasks@0.6.0`: focused background commands and completion notifications.

Explicitly out for now:

- Usher,
- OMP,
- `context-mode`,
- Plannotator,
- hashline/read replacement packages,
- extra sidebar/status packages,
- dynamic workflows and the separate `pi-phone` UI.

## When To Use What

| Situation | Use | Avoid |
| --- | --- | --- |
| Broad research or package comparison | `pi-web-access`, researcher subagents, T3 Codex search, notes in `docs/reference/` | Ponytail full/ultra narrowing the exploration too early |
| Understanding a codebase | `rg`, `pi-lens`, scout subagent | Installing read/edit replacement packages before `pi-lens` is understood |
| Risky change | `/plan`, review gate, small worktree | Editing main branch directly while uncertain |
| Independent implementation lane | native Git worktree, optionally created with `piwt` | Starting Pi in the root checkout or stacking worktree managers |
| Second opinion or code review | Kimi reviewer or independent T3 thread | Huge vague subagent tasks with no cap |
| Repeated loop with routing or evals | explicit code under `automation/` | Ambient workflow triggers in normal sessions |
| Small implementation/review cleanup | Ponytail `lite` | Ponytail during open-ended research if it becomes too terse |
| Long-running command | background task, then `/tasks` or bounded logs | Blocking the main conversation or polling constantly |
| Phone interaction | [Private T3 access](mobile-access.md) | Changing existing public routes or listeners |

## Subagents Vs Repo-Owned Automation

`pi-subagents` is for day-to-day delegation. Ask for a scout, researcher, planner, worker, or reviewer when the task can be isolated and summarized back.

Repo-owned automation is for loops where routing, budgets, retries, evaluation,
and outputs should be deterministic and reviewable. It lives under
`automation/` and runs only when explicitly invoked.

Rule of thumb:

- Use Pi leaves for a fresh local view or T3 for a different provider, host or full thread.
- If you can write the inputs, stop conditions, and scoring rule, build an explicit runner under `automation/`.
- Do not install an orchestrator because one task happens to contain several steps.

## Worktrees

Worktrees are mandatory for concurrent writers. Use them when:

- two agents may edit the same project independently,
- you want to try a branch without dirtying the main checkout,
- you are comparing implementations,
- a workflow may spawn editing agents.

Use persistent sibling worktrees for PR lanes. Start Pi only after entering the
real worktree so Pi, built-in tools, artifacts, and subagents receive the same
cwd. Keep the root checkout clean as a control plane, and keep one writer per
PR worktree. Read-only scouts and reviewers may share that lane.

In T3 Code, choose the worktree when starting the thread. For standalone
terminal use instead, the apply script installs an optional zsh helper:

```zsh
source ~/.config/pi_harness_setup/piwt.zsh
piwt feat/auth origin/main
```

`piwt <branch> [base]` defaults `base` to `HEAD`, creates a sibling directory
named `<repo>-<branch-with-slashes-replaced>`, changes into it, and starts Pi.
It intentionally does not auto-remove the worktree. A merged PR or an old
folder is a reason to inspect it, not permission to delete it. From the
original checkout, for a lane targeting `origin/main`:

```bash
git worktree list --porcelain
git -C ../repo-feat-auth status --short --ignored
git -C ../repo-feat-auth log --oneline origin/main..HEAD
```

Confirm the target ref is current, the path and branch match, and no thread,
process or lock still uses the lane. A squash merge can leave commits in that
log: verify their contents against the merged change. Check ignored files too;
Git can remove them even when ordinary status looks clean. Preserve local-only
work and skip uncertain or broken checkouts.

With removal authorized, recheck immediately, then run `git worktree remove ../repo-feat-auth`
without force. Verify the path and its registration are gone and the other
worktrees remain. Branch deletion is a separate decision.

For multiple active PRs, run one Pi session from each persistent worktree.
Keep one writer per checkout. Wait for the foreground worker before editing.

## Plan Mode

Plan mode remains the simple bundled plan-mode extension. Use it for:

- exploration before changing files,
- risky setup,
- ambiguous refactors,
- reviewing remote/mobile/security changes.

Plannotator stays out until we decide we need a richer plan UI.

## Ponytail

Ponytail defaults to `lite`.

Good use:

- implementation,
- review,
- pruning unnecessary abstraction,
- small diff discipline.

Bad use:

- early research,
- package discovery,
- situations where breadth matters more than minimality.

## Remote and mobile

Use [mobile access](mobile-access.md) to reach an existing T3 thread from a
phone. This does not move the thread or authorize cross-machine delegation.

## Skill Shelf

The [shared profile](../../pi/package-profiles/lean-default.json) selects the
personal skills. BTW supplies its own skill and read-only `/btw:ask`.

- **t3-orchestration** guides full thread delegation, host and provider choice, and result verification.
- **prove-outcome** is discoverable when success at one step may conceal
  failure for the consumer. Use the caller's observation as evidence. This
  follows [Testing Library's guiding principles](https://github.com/testing-library/testing-library-docs/blob/d277da123215ea39ce91702282e8168cebb32e57/docs/guiding-principles.mdx).
- **/skill:correct-pattern** is manual. Try `/skill:correct-pattern Audit the last three sessions in this project. What still needs a fix? No edits.`
  Cross-check the outcomes against current behavior. A thread and its PR are
  one incident, not two. Require two independent failures or one costly false
  pass before proposing a safeguard. Check a failure and a valid neighbor. The method draws on Lauren Tan's [correct](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/correct/SKILL.md)
  and [Make it yours](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/docs/guide/09-make-it-yours.md).

All follow the current project's instructions and permissions. Ponytail
stays at `lite`. Give children specific evidence requests. They inherit no
personal skill catalog. Try the [independent reader exercise](../../tests/fixtures/parcel/README.md).

The [Pi skill catalog](https://docs.pi.dev/latest/skills) advertises names,
descriptions and file paths. Pi reads full instructions on demand. Manual
entries such as teach and zoom-out remain available via `/skill:name`.
The shared directory can be visible to other agents. Project trust,
package filters, extension-added resources and the child contract all
affect discovery. Inspect a fresh session after publication.

## Changing the harness itself

Record the idea in the [current plan](../current-plan.md). Classify the
change, identify the affected surface and check for competing owners.
Review installation, trust, smoke tests and rollback before implementing a
batch. Update the runbook and decision record with the observed results.

## Rebuild And Verification

Apply the user-level profile with:

```bash
node scripts/apply-pi-setup.mjs
```

Run `node scripts/apply-pi-setup.mjs --check` before and after apply on **both**
hosts. Git pull is not publication. Runtime pins, managed boundaries, recovery
and no-model checks are in [shared sync](../operations/shared-harness-sync.md).

To pick up a published profile in the same conversation, wait for Pi and
its background jobs to finish. In the thread's command palette choose
**Restart agent session**. Your next message starts Pi again. Agents can
use the [T3 API refresh procedure](../operations/refresh-pi-via-t3.md).

## Files To Know

| File | Purpose |
| --- | --- |
| `AGENTS.md` | How future agents should navigate this repo. |
| `CONTEXT.md` | Current mental model and vocabulary. |
| `scratchpad.md` | Unsettled thoughts and working notes. |
| `docs/README.md` | Human documentation index and agent routing hints. |
| `docs/current-plan.md` | Build/config gate. |
| `docs/getting-started/` | Installation and first-use paths. |
| `docs/guides/` | Task-oriented usage guides. |
| `docs/operations/` | Rebuild, maintenance, and recovery procedures. |
| `docs/decisions/` | Durable choices and tradeoffs. |
| `docs/reference/` | Research syntheses and source notes. |
| `docs/history/` | Executed plans and trial evidence. |
| `pi/agent/` | Versioned Pi user-level guidance/assets. |
| `pi/package-profiles/` | Package profiles and install rationale. |
| `pi/user-config/` | Templates for user-level config stored outside the repo. |
