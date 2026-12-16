---
description: Gather context, plan, then implement and validate the requested outcome
argument-hint: "<task>"
---
Task: $@

Use Pi `subagent` roles, `t3-orchestration` threads or both. Parallelize independent work and inspect evidence before dependent steps. Give each child the original task, decisions, constraints and success criteria, not just prior summaries.

1. Ask `scout` for the relevant code paths, existing patterns, tests, and unknowns.
2. Ask `planner` to recommend an approach using that evidence.
3. If no unresolved decision or blocker prevents implementation, give `worker` the task, plan, and relevant scout evidence. Otherwise resolve the blocker with the user before proceeding.

Give concurrent writers separate worktrees. Integrate their changes and verify the combined result. Return the outcome, changed files, actual validation results, and remaining uncertainty. Do not present partial or unverified work as fully validated, or claim independent review occurred.
