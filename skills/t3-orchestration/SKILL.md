---
name: t3-orchestration
description: Use in a T3 thread when work needs a specific provider or host, a full child thread, or tools unavailable to cheap Pi subagents, or when the user requests moving a conversation. Choose the provider and host separately.
---

# Delegate work; move a thread only on request

Keep small, coupled work here. Use cheap native Pi `subagent` leaves for ordinary
research, review, implementation and parallelism. Reserve T3 `delegate_task`
for a real provider, host, full-thread or tool need they cannot meet. A T3
child is a full thread, not a Pi leaf. It can delegate when its brief permits
and the runtime supports it. State that explicitly in the brief when useful,
including for remote Pi fan-out. Don't bounce the same assignment between
hosts. Never expand the user's scope.

## Choose by destination, from any of the three machines

Use already approved direct links autonomously. No host is disposable.

- **Mac**: interactive development, macOS tools and UI validation. Protect the user's active work.
- **x1-dev**: default for long jobs, builds, Linux checks, parallel experiments and heavy tests. Use the development guest, not the hypervisor. Respect the directory layout, other agents and resource headroom. Use project-local dependencies and clean up only your own temporary files. Leave the OS, GPU, NPU and drivers alone.
- **Homelab**: only when the RTX 2080 / CUDA or an existing service is required. Check load and service impact first. Protect persistent workloads. Never use it as overflow, even when x1-dev is down.

These are this operator's machines, not a trust grant based on a hostname.
Verify the linked identity, account and local machine/project instructions.
Full Access is the intended T3 mode on these trusted hosts and links, not a
sandbox or permission to administer systems. Do not change links, permissions,
credentials, services or system configuration without specific authorization.

## Launch and verify

1. For remote work, use `t3_environment_links` and the returned `environmentId`.
   Check access and expiry from the sending host. Links are directional and
   don't chain. Use `t3_environment_read` to verify the actual machine behind
   a role like x1-dev and check load; confirm the project with `t3_project_list`.
   A client connection isn't a link. Report missing or ambiguous targets.
   Never guess an address or request pairing codes in chat.
2. Use `orchestrator_capabilities` on the destination. Set `target.driverKind`
   and `target.providerInstanceId` to a runnable pair from that catalog. Remote:
   use the same `target.environmentId` and confirmed `target.projectId`. Local:
   omit the environment on both calls. Prefer Pi `openai-codex/gpt-6.3-astra`
   with `target.options.thinking` set to `high` when advertised. Its Pi children
   use Kimi K3.1 Pro at medium. Choose Codex for independent reasoning, native
   search, review or implementation when useful, including at the outset.
   Respect requested providers and use only advertised options. A browser
   cannot prove native desktop behavior. Never silently substitute a provider or host.
3. Give `delegate_task` a self-contained objective, scope, expected revision,
   allowed actions (including further delegation and Git), deliverable, checks
   and stop condition. Use `isolation: "worktree"` for independent local writers.
   T3 0.1.16 rejects it on linked targets: require a pre-isolated destination
   project or stop; never downgrade independent writers to a shared checkout.
   A shared checkout is for an existing target or coordinated work. Do not
   assume local edits travel. Before editing or testing, require the child to
   verify the destination project, `git rev-parse HEAD` and `git status --short --branch`.
   A different path can be a valid worktree: compare `git rev-parse --path-format=absolute --git-common-dir`
   in both checkouts **on the destination**, not across machines. A shared Git
   directory doesn't prove the revision or include uncommitted edits. Stop on
   an unresolved mismatch or if the task requires a specific checkout that's absent.
   Commit or push only when instructed within the original authorization.
   Otherwise return a retrievable patch. Never stash or publish unrelated changes.
4. Capture the run ID. Follow T3's returned next instruction. Continue
   independent work, not polling. A receipt, timeout or child with outstanding
   work isn't completion. A nested Pi `completed` receipt without its result or
   artifacts is unverified: if authorized, use the run ID to recover existing
   artifacts without polling or relaunching; stop if they are inaccessible.
   Check the returned host, revision, commands, outputs and actual diff or branch. Integrate
   deliberately and check the combined outcome (`prove-outcome`). For a rollout,
   report which directions were reachable and which returned actual tasks, by
   provider. For nested runs verify each child's result and parent wake separately.
   If an old session still blocks the new policy, report the block and give the
   exact check to repeat in a fresh session. Don't bypass it.
5. Only to continue this conversation elsewhere on user request, finish or stop
   children and use `t3_thread_handoff`. Review what will travel and let the user
   confirm. A Markdown handoff note is not a machine transfer.
