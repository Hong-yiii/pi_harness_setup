# Guides

Task-oriented instructions for using the harness.

| Task | Guide | Status |
| --- | --- | --- |
| Start in T3 Code | [Daily workflow](pi-harness-workflow-manual.md) | Default |
| Delegate within a Pi thread | [Subagent roles](pi-harness-workflow-manual.md#pi-subagents) · [Kimi setup](kimi.md) | Native Kimi batches and isolated writers |
| Delegate between machines or move a thread | [Linked environments](pi-harness-workflow-manual.md#delegation-between-machines) | Mac → both Linux hosts verified; thread handoff Untested |
| Open an existing checkout or recover conversations | [Find existing work](pi-harness-workflow-manual.md#find-existing-work) | Per environment, best-effort import |
| Review changes with Hunk | [`hunk.md`](hunk.md) | Adopted |
| Ask a side question without derailing main | [`side-questions.md`](side-questions.md) | Local BTW trial; interactive acceptance pending |
| Use a phone as a control surface | [`mobile-access.md`](mobile-access.md) | Host setup checked; phone delivery Untested |

The [cmux SSH guide](cmux-ssh-remote.md) is deprecated. See [ADR 0017](../decisions/0017-t3-daily.md) for the switch to T3 Code.

Installation and recovery procedures live under [`../operations/`](../operations/). Start with the guide for normal use; follow an operation only when installing, rebuilding, or diagnosing the relevant layer.

> **Agent hint:** when behavior changes, update the canonical guide first and leave validation evidence under `../history/` rather than copying the workflow into a trial log.
