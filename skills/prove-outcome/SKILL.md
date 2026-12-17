---
name: prove-outcome
description: Use when a green check might miss what a caller or user actually observes, such as a build that passes while its shipped output fails. Skip simple lookups and checks that already exercise the claimed outcome.
---

# Prove the outcome

1. State the claim in the caller's terms. Identify the exact input, artifact or revision, and what the caller should observe. Take the expected result from the request, a documented contract or a known example independent of the implementation.
2. Trace the path to the caller, including any machine or session boundary. What could still be wrong if the current check passed? Pick the smallest existing project check that would expose that difference. For a release, exercise the delivered artifact from outside the source tree.
3. Within the task's permissions, observe the result directly. When practical, try a known bad case and a valid neighbor through the same path. Check that the bad case fails for the predicted reason. A process exit, producer log or delegate's summary alone cannot establish what reached the caller.
4. Report expected and observed behavior, the command or action, and the limit of the evidence. If access, a fixture or permission is missing, stop there and mark the claim unverified. Name the missing observation.

Choose the check that matches the claim, not every check below:

- **Rollout:** a merge proves source state. Check the installed version on the target, then exercise the feature in a fresh session. An existing session can still enforce the old rules.
- **Delivery:** a sender's success isn't receipt. Check the intended device and route. A foreground reply doesn't prove background notification delivery; an alert doesn't prove approval.
- **Cleanup:** verify what disappeared and what had to survive. A move to Trash is recoverable, not evidence of space reclaimed. Measure free space before and after if that's the goal.

Follow local instructions. Do not install dependencies, expand access, edit unrelated files or change the target to make a check pass.
