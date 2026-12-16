# Automation

This directory is for explicit, repo-owned agent automation:

- deterministic loops,
- model routing rules,
- eval cases and scoring,
- bounded fanout,
- resumable run state,
- reports that compare routes or prompts.

Nothing here is loaded into ordinary interactive Pi sessions. Run automation
through a script or command with explicit inputs, budgets, concurrency, and an
output directory.

Keep two concepts separate:

- `pi-subagents` handles conversational delegation inside an interactive task.
- `automation/` handles loops whose control flow and evaluation rules we own.

## cmux upgrade verification (deprecated trial)

`cmux-upgrade.mjs` preserves the former native browser-routing checks and
receipt comparison. It cannot install, restart or approve an upgrade. The
[recorded native runs](../docs/operations/cmux-upgrade.md) failed acceptance.
This trial is not part of the [T3 Code workflow](../docs/guides/pi-harness-workflow-manual.md).
