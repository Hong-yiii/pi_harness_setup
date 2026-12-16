---
name: correct-pattern
description: On explicit request, investigate whether a repeated mistake or a costly false pass warrants a project-level safeguard.
disable-model-invocation: true
---

# Correct a pattern

1. Require two independent instances of the same failure or one demonstrated costly false pass. Cite each observation and its consequence. Two reports of one event count once. Below that threshold, describe the isolated issue and stop.
2. Find the owner of the decision that admitted the mistake. Separately establish the expected outcome from a caller, requirement or independent example. Explain why the old check stayed green. If the rule depends on judgment or the evidence conflicts, leave the decision with the owner.
3. Prefer removing the misleading path at its source. Otherwise use an existing type, validation boundary or focused regression test. Keep the correction local and proportionate. Only change code or repository policy when the task and project rules authorize it. Without permission, stop at a proposal. Never rewrite personal defaults, install dependencies or seek broader privileges.
4. Exercise a historical bad input and a nearby legitimate input through the same boundary. Show the former gap, then demonstrate rejection for the intended reason and acceptance of the valid case. Report commands, observations, remaining uncertainty and any judgment left to reviewers. Mark unavailable checks unverified.
