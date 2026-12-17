# Operations

Environment-sensitive procedures for installing, rebuilding, maintaining, and recovering the harness.

| Operation | Document | Scope |
| --- | --- | --- |
| Sync/check the shared Mac/Linux harness | [`shared-harness-sync.md`](shared-harness-sync.md) | Current parity, runtime migration and recovery |
| Refresh Pi in an existing T3 thread | [`refresh-pi-via-t3.md`](refresh-pi-via-t3.md) | Check for work, detach one idle session via the API and verify retained context |
| Apply the selected Pi package profile | [`initialize-packages.md`](initialize-packages.md) | User-level Pi configuration |
| Provision or rebuild the Ubuntu homelab | [`ubuntu-homelab-setup.md`](ubuntu-homelab-setup.md) | Ubuntu x86_64 reference host |
| Validate or extend observability | [`observability.md`](observability.md) | Local status baseline active; trace backend open |

Start with [bootstrap](../getting-started/bootstrap.md) on each Pi host.
Use [T3 Code](../guides/pi-harness-workflow-manual.md) for daily work and
[linked environments](../guides/pi-harness-workflow-manual.md#delegation-between-machines)
for cross-machine delegation. Installing Pi does not link machines.

The cmux [setup](cmux-setup.md), [upgrade](cmux-upgrade.md) and
[rollback](cmux-rollback.md) runbooks and [shared browser service](shared-browser.md)
are **deprecated**. They document the former installation, not steps for a
new host. The old browser installer now requires explicit legacy opt-in.

Before running an operation:

1. read its status and platform prerequisites;
2. identify owner-specific paths, aliases, and host assumptions;
3. preserve credentials and host-local state;
4. review rollback and smoke-test instructions.

> **Agent hint:** substantial changes to packages, remote access, observability, or another high-authority surface must first be recorded in [`../current-plan.md`](../current-plan.md).
