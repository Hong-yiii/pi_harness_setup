<div align="center">

# Pi Harness for T3 Code

**One Pi setup for a Mac workstation, a Linux development machine and a homelab.**

[![T3 Code](https://img.shields.io/badge/T3_Code-daily_workspace-66e4cf?style=flat-square)](https://github.com/pingdotgg/t3code) [![Pi 1.10.0](https://img.shields.io/badge/Pi-1.10.0-f06292?style=flat-square)](https://github.com/earendil-works/pi) [![Kimi](https://img.shields.io/badge/Kimi-5_subagent_roles-a78bfa?style=flat-square)](docs/guides/kimi.md) [![last commit](https://img.shields.io/github/last-commit/Hong-yiii/pi_harness_setup?style=flat-square&color=64748b)](https://github.com/Hong-yiii/pi_harness_setup/commits/main)

[Setup](#quick-start) · [First task](docs/getting-started/first-real-project.md) · [Daily workflow](docs/guides/pi-harness-workflow-manual.md) · [All docs](docs/README.md)

</div>

## Start in T3 Code

I use [T3 Code](https://github.com/pingdotgg/t3code) to choose a machine,
open a project, follow a thread and review results inline. [Pi](https://github.com/earendil-works/pi)
runs in the selected Git worktree. This repo gives Pi the same tools, skills
and agent roles across hosts without copying credentials or live sessions.

One machine is enough. Start a Pi thread, confirm the branch and existing
changes, then ask for a plan or a small edit. Add a second environment only
when you need its checkout, tools or runtime.

## Pi subagents

Pi handles small tasks directly. For a separate question, give one Kimi
subagent a fresh brief with a goal, boundaries and a stopping point.

| Role | What to ask for |
| --- | --- |
| **Scout** | Trace the entry point and return exact file and line references. |
| **Researcher** | Check primary sources and flag conflicts or gaps. |
| **Planner** | Propose ordered changes and a way to verify each one. |
| **Worker** | Make a scoped change and report the actual diff and checks. |
| **Reviewer** | Inspect the brief and diff independently, then report findings and coverage gaps. |

Only the worker can edit. Run independent readers together and give concurrent
workers separate Git worktrees. The parent integrates and verifies their work.
Fresh installs use GPT-6.3 Astra for the parent and Kimi K3.1 Pro for these
roles. Existing parent preferences stay local.

> Try it: “Ask a scout to trace how the installer selects packages. Return
> the entry point, file paths and line ranges. Don’t edit anything.”

[Subagent workflow](docs/guides/pi-harness-workflow-manual.md#pi-subagents) · [Kimi setup](docs/guides/kimi.md) · [Delegation policy](pi/agent/AGENTS.md)

## Delegation between machines

Already have a checkout? [Open the existing folder or find past conversations](docs/guides/pi-harness-workflow-manual.md#find-existing-work)
on the machine where the agent ran. You don't need to clone the repo to read a thread.

![Example pair of hosts: client access and directional delegation links are separate.](docs/assets/pi-harness-architecture.svg)

| If you want to… | In T3 Code… |
| --- | --- |
| Start on Linux | Select the Ubuntu environment and open a Pi thread there. Its Kimi subagents work on Ubuntu too. |
| Run lengthy builds or Linux tests while editing on Mac | Delegate the exact revision to **x1-dev**. |
| Verify CUDA behavior | Use **homelab** after checking GPU availability and service load. |
| Finish the same change on Linux | Choose **Continue on another machine**. The thread and edits move to a new worktree; the source becomes read-only. |

The [T3 orchestration skill](skills/t3-orchestration/SKILL.md) routes research,
implementation, review and checks to full threads here or on a trusted machine.
Links are directional. See [link permissions, example request and handoff](docs/guides/pi-harness-workflow-manual.md#delegation-between-machines).

## Phone access: Tailscale and T3 Connect

![Tailscale HTTPS is the preferred phone route. T3 Connect provides backup access and delivers background notifications from the host.](docs/assets/t3-access.svg)

I prefer **Tailscale HTTPS** for private access and use **T3 Connect** for
backup and push. Both routes reach the same thread. Switching routes doesn't
move code or give agents permission to work on another host. A Tailscale
route discovered through Connect may still need Connect to sign in; pair it
directly before relying on it independently.

[Phone setup and route checks](docs/guides/mobile-access.md) · [T3 Code remote access](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/remote-access.md)

**Verification status:** The [release record](docs/history/2026-12-16-portable-pi-acceptance.md)
covers Mac and Linux publication checks, a live Kimi reviewer, browser navigation
and inline HTML. [Post-merge checks](docs/history/2026-12-16-portable-pi-acceptance.md#post-merge-observations)
confirmed readable imports on two Linux environments and host-side Connect
and activity publishing on three machines. The [three-machine rollout](docs/history/2026-12-17-t3-rollout.md)
verified six directed links and live Codex tasks from the Mac to both Linux
hosts. Nested Pi delegation, thread handoff, native desktop control, phone
steering, fallback, push delivery and reconnect remain **Untested** end to end.

**Deprecated here:** cmux, the shared browser service, the dynamic workflow
template and `pi-observability`. T3 Code owns daily work. Open TUI and `piwt`
remain available for terminal use. The tmux installer and template are removed.
If `~/.tmux.conf` links to the [old template](https://github.com/Hong-yiii/pi_harness_setup/blob/e45e28b/terminal/tmux/tmux.conf),
save a standalone copy before updating that checkout.
The [former runbooks](docs/operations/README.md), [trial records](docs/history/README.md)
and [decision history](docs/decisions/0017-t3-daily.md) remain available.

## Quick start

These steps configure Pi on the machine where you want it to run. They don't
install T3 Code, link machines or change network access. Pi `1.10.0` requires
Node `>=22.19.0`. For an existing installation, read the [runtime migration](docs/operations/shared-harness-sync.md#runtime-migration) first.

```bash
git clone https://github.com/Hong-yiii/pi_harness_setup.git
cd pi_harness_setup
npm install -g --ignore-scripts @earendil-works/pi-coding-agent@1.10.0
node scripts/apply-pi-setup.mjs --check
```

> [!CAUTION]
> Preview first. Exit 1 with `DRIFT:` is expected before first publication;
> an exception is not. Review every `RETIRE` path: applying moves matching
> files out of discovery even if you installed or edited them yourself.

Follow [validate and apply](docs/operations/shared-harness-sync.md#validate-and-apply)
in the environment T3 Code uses to launch Pi. The installer backs up managed
changes and preserves unrelated settings. Verify the result in a fresh thread.
Repeat on each host; pulling Git alone doesn't publish the harness.

[Mac setup](docs/getting-started/bootstrap.md) · [Ubuntu x86_64 setup](docs/operations/ubuntu-homelab-setup.md) · [Recovery](docs/operations/shared-harness-sync.md) · [Standalone worktrees](docs/guides/pi-harness-workflow-manual.md#worktrees)

## What this repo manages

| Path | Contents |
| --- | --- |
| [Pi profile](pi/package-profiles/lean-default.json) | Exact runtime and package pins, resource filters and selected skills. |
| [Pi assets](pi/agent/) | Agent roles, prompts, guidance and extensions that check tool and delegation boundaries. |
| [Skills](skills/) | Shared skill sources published to `~/.agents/skills`. |
| [Scripts](scripts/) | Host setup, publication, drift checks and validation. |
| [Terminal](terminal/) | Optional `piwt` helper, terminal templates and legacy configuration. |
| [Automation](automation/) | Explicit scripts and evaluations, never loaded into ordinary Pi threads. |

<details>
<summary>Pi tools and their responsibilities</summary>

| Surface | Owner | Boundary |
| --- | --- | --- |
| Subagents | `pi-subagents` | Fresh Kimi leaves, parallel tasks and chains. |
| Orchestration | T3 Code | Full threads, provider choice and linked machines. |
| Public research | `pi-web-access` | Exa search and direct fetch, no browser cookies. |
| Code exploration | `pi-lens` | Code navigation and diagnostics. |
| Terminal status and palette | `pi-open-tui` + `awesome-pi-themes` | Pi terminal only, neon-sakura theme. |
| Side questions | `pi-btw` | Prefer read-only `/btw:ask` while the parent works. |
| Background commands | `pi-background-tasks` | Long-running commands and completion notifications. |
| Implementation style | `@dietrichgebert/ponytail` | `lite`, not an orchestrator. |
| Parallel edits | Native Git worktrees | One writer per checkout. |

See [package installation](docs/operations/initialize-packages.md) and the [worktree decision](docs/decisions/0010-use-native-worktrees-for-pr-lanes.md).

</details>

## Maintaining the harness

Start with [CONTEXT.md](CONTEXT.md) and the [current plan](docs/current-plan.md).
Review changes in batches: name the owner, trust boundary, rollback and
smoke test. Record durable choices in [decisions](docs/decisions/README.md),
research in [reference](docs/reference/README.md), results in [history](docs/history/README.md)
and open questions in [scratchpad.md](scratchpad.md).

Coding agents should read [AGENTS.md](AGENTS.md) first. Keep credentials,
browser data, local `.pi/` and `.pi-subagents/` state, session logs and
generated package trees out of Git.
