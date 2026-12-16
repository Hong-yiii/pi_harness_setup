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

Use a child for a question with a clear stopping point. Each `subagent({agent, task})`
call runs one [Kimi](kimi.md) role in the foreground on the Pi host. It starts
fresh: include the goal, scope, constraints, evidence required and when to stop.
Children don't inherit the parent's skills or delegate further.

| Role | Evidence to check before advancing |
| --- | --- |
| scout | Inspected source ranges and entry point |
| researcher | Primary URLs, contradictions and unanswered questions |
| planner | Ordered changes, decision points and checks |
| worker | Actual diff against starting state, changed paths and tests |
| reviewer | Severity, findings or explicit no findings, scope and gaps |

The read-only roles can read and search files, but have no shell. Only the
researcher adds web tools. Only the worker gets edit, write and bash. Record
the starting diff and let the worker run alone. Give the reviewer the original
brief and the actual diff, not just the worker's summary.

Use `/scout-and-plan` to stop at a plan. `/implement` includes implementation.
`/implement-and-review` requires independent review of the actual changes.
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

**Untested on this Mac/homelab pair.** These steps follow T3 Code's
[linked environments documentation](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/remote-access.md#link-another-environment)
and the [Pi delegation policy](../../pi/agent/AGENTS.md).

**Start on another machine** if the whole task belongs there. Select the
Ubuntu environment in T3 Code, open the project there and start Pi. Its Kimi
subagents use that checkout. [Publish the profile](../operations/shared-harness-sync.md)
and authenticate on that host separately. Selecting a host in your client
doesn't grant an agent on the Mac permission to delegate to it.

![Client access and the optional one-way agent link are separate.](../assets/pi-harness-architecture.svg)

**Delegate a check** if the parent thread should stay on the Mac:

1. On the source machine, open **Settings → Environments → Linked environments
   → Link** or use T3's link card. Confirm the destination privately. Links
   are directional. **Read only** permits inspection, not task launches;
   choose **Supervised** for delegation with approvals. Never paste a pairing
   code into chat.
2. Name the destination, project and exact observation. This harness limits
   T3 delegates to read-only Codex specialists, even across machines. It
   doesn't send a Kimi worker or copy your local diff to the other checkout.
3. Check capabilities on the target environment and use its Codex provider
   and project for the [specialist request](#research-and-ui-specialists).
   The [Pi guard](../../pi/agent/extensions/daily/policy.mjs) matches provider IDs
   to the environment requested during discovery. Omit both environment IDs
   for local tasks. T3 still controls actual permissions.
   Require evidence from that target. If the link, provider or tool is
   missing, report the blocker rather than checking a different machine.

Example from the Mac, with a page already running on Ubuntu:

> On the linked Ubuntu homelab, ask a browser specialist to open the project's
> existing preview at the URL I supplied. Report the visible heading and build
> ID, then stop. Don't start a server, edit files or substitute a Mac preview.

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

Before a specialist, call `orchestrator_capabilities`. Require a runnable
Codex instance. Use T3 `delegate_task` with explicit driver and provider ID,
role research or test, and a title beginning `[browser]`, `[desktop]` or
`[native-search]`. For a linked host, use its `environmentId` for the
capability check and `target.environmentId` in the task. Specify target,
allowable actions, evidence and stop condition. Require the actual desktop
capability for native apps. Follow T3's next instruction and retain pending
status until terminal evidence arrives. Stop at missing tools or access.
[Global instructions](../../pi/agent/AGENTS.md) give the exact contract.
No connector installation or CLI substitution.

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
| Broad research or package comparison | `pi-web-access`, researcher subagents, notes in `docs/reference/` | Ponytail full/ultra narrowing the exploration too early |
| Understanding a codebase | `rg`, `pi-lens`, scout subagent | Installing read/edit replacement packages before `pi-lens` is understood |
| Risky change | `/plan`, review gate, small worktree | Editing main branch directly while uncertain |
| Independent implementation lane | native Git worktree, optionally created with `piwt` | Starting Pi in the root checkout or stacking worktree managers |
| Second opinion or code review | `pi-subagents` reviewer/scout/planner roles | Huge vague subagent tasks with no cap |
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

- If you want a second pair of eyes, use `pi-subagents`.
- If you can write the inputs, stop conditions, and scoring rule, build an explicit runner under `automation/`.
- Do not install an orchestrator because one task happens to contain several steps.

## Worktrees

Worktrees are mandatory for parallel workflows. Use them when:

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
It intentionally does not auto-remove the worktree. After the PR is merged or
abandoned:

```bash
cd /path/to/original/repo
git worktree list
git worktree remove ../repo-feat-auth
git branch -d feat/auth
```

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

- **prove-outcome** is discoverable when success at one step may conceal
  failure for the consumer. Use the caller's observation as evidence. This
  follows [Testing Library's guiding principles](https://github.com/testing-library/testing-library-docs/blob/d277da123215ea39ce91702282e8168cebb32e57/docs/guiding-principles.mdx).
- **/skill:correct-pattern** is manual. Bring two independent incidents or
  one costly false pass. Find the owner and check both a failure and a valid
  neighbor. The method draws on Lauren Tan's [correct](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/correct/SKILL.md)
  and [Make it yours](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/docs/guide/09-make-it-yours.md).

Both follow the current project's instructions and permissions. Ponytail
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
and no-model checks are in `docs/operations/shared-harness-sync.md`.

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
