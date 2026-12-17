---
description: Implement and validate the requested outcome, with context gathering and planning only when needed
argument-hint: "<task>"
---
Task: $@

Use Pi `subagent` roles, `t3-orchestration` threads or both. Give each child the original task, decisions, constraints and success criteria, not just prior summaries.

1. Use `scout` only for gaps in the code map and `planner` only for unresolved approach, sequencing or risk. Batch independent probes. Resolve blocking decisions with the user before proceeding.
2. Implement small self-contained changes and tests directly. Delegate substantial independent outcomes in parallel, each with its validation. Offload long investigations when that saves context.

Give concurrent writers separate worktrees. Integrate their changes and verify the combined result. Reuse matching evidence; check gaps and integration boundaries. Return the outcome, changed files, actual validation results, and remaining uncertainty. Do not present partial or unverified work as fully validated, or claim independent review occurred.
