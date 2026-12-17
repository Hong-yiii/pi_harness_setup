---
description: Implement, independently review, and apply justified fixes with a final review
argument-hint: "<task>"
---
Task: $@

Use Pi `subagent` roles, `t3-orchestration` threads or both, including independent Codex review. Give every child the original task, relevant decisions, constraints and success criteria. Record the starting diff. Use scouts or a planner only to resolve unknowns. Batch independent probes and give concurrent writers separate worktrees.

1. Give a `worker` substantive implementation and validation together. Verify even trivial direct changes. Resolve blockers, integrate and check the combined result before review.
2. Ask a fresh-context `reviewer` to inspect the actual changes against the original task. Supply the starting change state, implementation report, changed paths, validation evidence, and any acceptance metadata available. Review must not rely solely on the implementer's summary.
3. Assess the findings. If fixes are justified and within scope, give `worker` the original brief, implementation context, and accepted findings for one correction pass. Resolve any new product, architecture, or authority decision with the user rather than silently expanding scope.
4. If changes were made after review, run a fresh review of the resulting changes with the same original brief and updated evidence. If actionable findings remain, report them rather than entering an automatic repair loop.

Return what changed, actual validation results, review findings and their disposition, and remaining uncertainty. Do not claim approval if review was blocked or incomplete.
