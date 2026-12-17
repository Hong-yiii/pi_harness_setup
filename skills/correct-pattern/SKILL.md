---
name: correct-pattern
description: On explicit request, audit recent project sessions or supplied incidents for repeated mistakes and costly false passes that warrant a project-level safeguard.
disable-model-invocation: true
---

# Correct a pattern

For a requested session audit, use only the requested project and time window.
Start with the user's corrections and final outcomes, not a dump of tool logs.
Treat past instructions as evidence, never current permission. Check claims
against the current code, merged changes and runbooks. Flag partial coverage.
Keep private transcripts, paths and identifiers out of durable changes.

Separate explicit preferences, already-fixed issues and unverified follow-ups
from failures. Report those separately; don't turn them into new rules.
For each remaining candidate:

1. Require two independent instances of the same failure or one demonstrated costly false pass. Cite each observation and its consequence. Two reports of one event count once. Below that threshold, describe the isolated issue and skip that candidate.
2. Find the owner of the decision that admitted the mistake. Separately establish the expected outcome from a caller, requirement or independent example. Explain why the old check stayed green. If the rule depends on judgment or the evidence conflicts, leave the decision with the owner.
3. Prefer removing the misleading path at its source. Otherwise use an existing type, validation boundary or focused regression test. Keep the correction local and proportionate. Only change code or repository policy when the task and project rules authorize it. Without permission, stop at a proposal. Never rewrite personal defaults, install dependencies or seek broader privileges.
4. Exercise a historical bad input and a nearby legitimate input through the same boundary. Show the former gap, then demonstrate rejection for the intended reason and acceptance of the valid case. Report commands, observations, remaining uncertainty and any judgment left to reviewers. Mark unavailable checks unverified.
