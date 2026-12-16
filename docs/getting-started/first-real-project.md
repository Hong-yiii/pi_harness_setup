# First Real Project

Start with one T3 Code thread and a small change on one machine.

## Goal

Learn the harness by completing one real, bounded change. The first run is not
an autonomy benchmark. It is a way to learn which controls are useful and which
ones create noise.

Choose a project with:

- a test or validation command,
- a small bug or feature that can finish in one sitting,
- source control with a clean starting point,
- no production deployment required.

## Before The First Run

If the user-level harness is not already published, follow the
[bootstrap preview and apply steps](bootstrap.md#apply-pi-config) first.

Select the actual project checkout in T3 Code and start a fresh Pi thread.
If T3 offers to clone an existing repo, [register its local folder](../guides/pi-harness-workflow-manual.md#find-existing-work) instead.
Check the initial diff and working directory. Use `/plan` for ambiguous work.

Approve project trust only after reviewing its `.pi/`, `.agents/`, `AGENTS.md`,
and `CLAUDE.md` files.

## The First Task

Start with this prompt, adjusted to the project:

```text
Map this repository before changing anything. Find the main modules, test
commands, local instructions, and the path involved in <small task>. Give me a
short plan, the likely risks, and the validation you would run. Do not edit yet.
```

Use `zoom-out` when you need the architecture around an unfamiliar area. Use
web search only for current external facts or primary documentation. Keep the
first exploration in the main session; use one scout subagent only when there
is a genuinely independent question.

When the plan looks right, leave plan mode. If the thread already uses a
dedicated worktree, stay there. Otherwise choose a new Git worktree in T3
Code for the implementation thread and give it the approved plan. Confirm
its branch and starting diff. Ask Pi to implement the smallest complete
change and run the project's normal checks.

For standalone terminal use, [the optional `piwt` helper](../guides/pi-harness-workflow-manual.md#worktrees)
starts its own Pi session. Don't start it alongside a T3 writer.

## Background Commands

Ask Pi to run servers, watchers, or long test suites as background tasks. The
extension exposes named jobs, bounded logs, stop controls, and completion
notifications. Useful user commands are:

```text
/jobs
/logs <task-id>
/kill <task-id>
/tasks
```

Use ordinary shell execution for quick commands. Background jobs are for work
that would otherwise block the conversation.

## Review with a Pi subagent

Keep one writer in the checkout. Once the edits are finished, give a
[reviewer](../guides/pi-harness-workflow-manual.md#pi-subagents) the original
brief and actual diff. The reviewer starts fresh and cannot run tests.

After the implementation:

1. Ask the reviewer for findings by severity, file references and coverage gaps.
2. Resolve findings in the worktree.
3. Review the final diff yourself.
4. Commit and open the PR only when the validation is understandable.
5. After merge, verify there is no remaining work before cleaning up the worktree.

If another host is needed, [delegate a check or move the thread](../guides/pi-harness-workflow-manual.md#delegation-between-machines).
A specialist can report a remote observation; moving the thread lets you
continue the edits there.

Do not build a custom routing loop yet. Record repeated work first. A workflow
earns a place under `automation/` after you have performed it manually enough
times to name its inputs, outputs, stop conditions, and evaluation signal.

## Learn The Harness

After each real task, add a few lines to this repo's `scratchpad.md`:

- what you used,
- what you ignored,
- what interrupted or confused you,
- what you wished existed,
- whether the final result was better because of a specific tool.

Accumulate those observations in the current plan review. Change the harness in
one reviewed batch instead of installing a package during the middle of project
work.

For Vim-style movement, learn only what the task exposes: `h/j/k/l`, `/`, `n`,
`N`, `Ctrl+d`, `Ctrl+u`, `gg`, and `G`.
