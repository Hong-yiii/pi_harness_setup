# Pi Harness Workflow Manual

Select the target environment and checkout in T3 Code. Start a fresh Pi
thread and inspect the working directory, branch and existing changes.
Parent credentials and model preferences stay local. See [Kimi](kimi.md).

## The Operating Loop

Use this loop when changing the harness itself:

1. Capture the idea in `docs/current-plan.md`.
2. Classify it as `Decided`, `Leaning`, `Trial`, `Open`, or `Rejected`.
3. Name the surface it affects: web/search, code exploration, read/edit, plan mode, worktrees, subagents, orchestration, observability, remote/mobile, UI, or safety.
4. Check surface ownership so one feature does not quietly become two competing owners.
5. Add install, rollback, smoke-test, and trust notes.
6. Execute the batch.
7. Update the runbook and decision doc with what actually happened.

Use this loop when working inside a normal project:

1. Start Pi from the project root.
2. Read the local `AGENTS.md` and nearby context docs.
3. Use `/plan` when the change is risky or ambiguous.
4. Use `pi-lens` and `rg` for code exploration.
5. Use `pi-subagents` for bounded scout/research/review tasks.
6. Create a native Git worktree before starting each independent implementation lane.
7. Put repeated routing or evaluation logic under `automation/`; keep it out of normal sessions.
8. Write back decisions, runbooks, or findings before the context evaporates.

## Current Lean Profile

The reusable profile is in `pi/package-profiles/lean-default.json`. The older
`initial-local.json` records the discovery batch and is no longer the target.

Installed user-level packages:

- `pi-open-tui@0.3.11`: shared active UI/status owner; Observability retained but disabled.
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
- extra sidebar/status packages.
- dynamic workflows and phone UI.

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

## Choosing a child

Pi handles small tasks directly. Use `subagent({agent, task})` for a
separable brief. Each child has fresh context and runs in the foreground.
The parent supplies constraints and criteria. Read-only agents have read,
grep, find and ls. Only the researcher adds the four web tools. Only the
worker adds edit, write and bash. No nested delegation or inherited skills.

| Role | Evidence to check before advancing |
| --- | --- |
| scout | Inspected source ranges and entry point |
| researcher | Primary URLs, contradictions and unanswered questions |
| planner | Ordered changes, decision points and checks |
| worker | Actual diff against starting state, changed paths and tests |
| reviewer | Severity, findings or explicit no findings, scope and gaps |

Use `/scout-and-plan` to stop at a plan. `/implement` includes implementation.
`/implement-and-review` requires independent review of the actual changes.
A read-only attestation is self-reported. Checked worker acceptance adds
structural checks, including a staged-index guard **when Git status is available**. A missing-report rejection alone does not demonstrate that guard. Neither level proves correctness.
Inspect failed or incomplete reports and stop dependent work.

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
`[native-search]`. Specify target, allowable actions, evidence and stop
condition. Require the actual desktop capability for native apps. Follow T3's
next instruction and retain pending status until terminal evidence arrives.
Stop at missing tools or access. [Global instructions](../../pi/agent/AGENTS.md)
give the exact contract. No connector installation or CLI substitution.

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

The optional zsh helper is installed by the apply script:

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

Select the intended existing T3 environment. Use [mobile access](mobile-access.md)
for phone checks. Keep environment selection and authentication local.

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
