---
name: t3-orchestration
description: Use in a T3 thread for same-machine or linked delegation, independent Codex research or review, parallel implementation, long-running builds, Linux or CUDA validation, specialized tools, or moving a conversation. Choose the provider and host separately.
---

# Delegate work; move a thread only on request

Keep small, coupled work here. Use native Pi `subagent` for fresh Kimi leaves.
Combine those with T3 `delegate_task` when another model, capability, checkout
or host helps. A T3 child is a full thread, not a Pi leaf. It can delegate
when its brief permits and the runtime supports it. State that explicitly in
the brief when useful, including for remote Pi fan-out. Don't bounce the same
assignment between hosts. Never expand the user's scope.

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
   Use `t3_environment_read` for relevant load and `t3_project_list` to confirm
   the destination project. A client connection isn't a link. If unavailable or
   ambiguous, report the blocker. Never guess an address or request pairing codes in chat.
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
   and stop condition. Use `isolation: "worktree"` for independent writers.
   A shared checkout is for an existing target or coordinated work. Do not
   assume local edits travel. Confirm the starting SHA and changes on target
   before editing or testing. Stop on a mismatch. Commit or push only when
   instructed by the delegator within the original authorization. Otherwise
   return a retrievable patch. Never stash or publish unrelated changes.
4. Follow T3's returned next instruction. Continue independent work, not polling.
   A receipt, timeout or child with outstanding work isn't completion. Check the
   returned host, revision, commands, outputs and actual diff or branch. Integrate
   deliberately and check the combined outcome (`prove-outcome`). Report gaps.
5. Only to continue this conversation elsewhere on user request, finish or stop
   children and use `t3_thread_handoff`. Review what will travel and let the user
   confirm. A Markdown handoff note is not a machine transfer.
