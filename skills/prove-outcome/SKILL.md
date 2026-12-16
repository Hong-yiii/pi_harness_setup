---
name: prove-outcome
description: Use when a green check might miss what a caller or user actually observes, such as a build that passes while its shipped output fails. Skip simple lookups and checks that already exercise the claimed outcome.
---

# Prove the outcome

1. State the claim in the caller's terms. Identify the exact input, artifact or revision, and what the caller should observe. Take the expected result from the request, a documented contract or a known example independent of the implementation.
2. Trace the local caller. What could still be wrong if the current check passed? Pick the smallest existing project check that would expose that difference. For a release, exercise the delivered artifact from outside the source tree.
3. Within the task's permissions, observe the result directly. When practical, try a known bad case and a valid neighbor through the same path. Check that the bad case fails for the predicted reason. A process exit, producer log or delegate's summary alone cannot establish what reached the caller.
4. Report expected and observed behavior, the command or action, and the limit of the evidence. If access, a fixture or permission is missing, stop there and mark the claim unverified. Name the missing observation.

Follow local instructions. Do not install dependencies, expand access, edit unrelated files or change the target to make a check pass.
