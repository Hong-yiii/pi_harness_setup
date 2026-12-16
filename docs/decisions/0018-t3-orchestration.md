# 0018. T3 threads and native Pi fan-out

Accepted for cutover. Replaces the foreground-only and specialist-only
restrictions in [0017](0017-t3-daily.md). Retains [one writer per worktree](0010-use-native-worktrees-for-pr-lanes.md)
and [one shared profile](0015-enforce-cross-host-harness-parity.md).

## Decision

Use [T3 delegation](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/subagents.md)
for full threads on the same or a linked machine. Use native Pi subagents for
Kimi leaves. A T3 Pi child is a normal Pi session: explicitly authorize further
delegation in its brief when useful. Pi leaves have no orchestration tools or
inherited skill catalog. Git instructions come from the delegator within the
original task's authority. A work assignment alone does not authorize a push.

The [parent skill](../../skills/t3-orchestration/SKILL.md) owns placement, not a
second scheduler. Prefer x1-dev for heavy and long jobs, Mac for interactive
work and homelab only for required CUDA or resident services, in any direction.
A machine name alone does not establish trust. Full Access on the three trusted
hosts and their direct links avoids the parent and link permission ceilings;
[Pi Auto behaves as Supervised](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/providers-pi.md#permission-modes).
This deliberately trades prompts for normal OS-user authority. Host etiquette
is instruction, not confinement. No host is disposable. Do not copy this access
choice to other installations by default.

## Why

The previous guard blocked the package's structured batches, while the
package rejects concurrent foreground calls. A title tag and a read-only
prefix also prevented legitimate implementation without providing isolation.
Instead, check each Pi leaf's contract, isolate async and batched writers
with native Git, and match the explicit T3 provider and driver to discovery
on the requested host. T3 enforces its own permissions. Neither hook checks
shell activity, tool calls outside Pi, or the correctness of a result.

Check the deliverable, not just the receipt. Use the [cutover checks](../operations/shared-harness-sync.md#t3-cutover)
for publication, live validation and recovery. No old-mode switch.
