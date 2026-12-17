---
description: Gather local code context, then produce a grounded plan without implementing
argument-hint: "<task>"
---
Task: $@

Use Pi `subagent` roles or `t3-orchestration` threads. Batch independent scouts early. Give each child the original task and relevant decisions, constraints and success criteria, not just prior summaries. Check evidence before planning.

1. Ask `scout` to map the code needed to understand the task, with evidence and unknowns.
2. Inspect the result. If a blocker prevents planning, report it; otherwise give `planner` the task and scout findings to recommend an approach and validation. Assess the recommendation rather than adopting it automatically.

Keep the entire workflow read-only. Return the plan and any decisions needed before implementation. Do not implement.
