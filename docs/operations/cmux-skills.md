# Official cmux skills

The `cmux`, `cmux-workspace` and `cmux-browser` directories under `skills/`
are complete, byte-identical upstream bundles, each with upstream's root license
notice included. They are pinned delivery assets, not harness-authored
instructions. Upstream owns their content; do not patch
those files locally. The separate `cmux-remote` skill contains only this
harness's Linux transport mapping and browser destination preference.

Observed 28 November 2026: native Mac cmux reports 0.65.2 (111), revision
`9d01f956c`. Source is pinned to the corresponding full
[upstream revision](https://github.com/manaflow-ai/cmux/tree/9d01f956c51cd895e10e7d56b6dd7b5f6fcce625/skills).
`pi/cmux-upstream.json` records provenance and SHA-256 for every upstream file.
Optional sibling skills linked by upstream, such as cmux-settings and
cmux-capture, are not installed by this profile.

## Refresh

Use the official source or a skill installer to fetch the three complete
bundles at a reviewed commit into a fresh task-specific staging directory.
Replace their complete source directories and regenerate the provenance hashes
from that upstream staging tree. Review the source revision against the installed
CLI contract; do not fix a stale example by editing the installed mirror.
The upstream [distribution instructions](../../skills/cmux-browser/SKILL.md#skill-distribution-and-refresh)
document its supported installer. This harness uses pinned, unchanged bundles
so shared apply works offline and the same files reach Mac and Linux.

Publish through the normal check/apply operation. For a targeted live rollout,
back up and copy only these skill files, the narrow adapter, the cmux section
of global guidance, and append the required skill allowlist entries. Preserve
model choices, other settings, credentials and running sessions. An existing
agent can explicitly read the new files without a reload; new sessions discover
the new skill descriptions automatically.

## Verification and recovery

Compare every official file with the pinned staging tree and provenance hashes.
Run the shared apply tests for publication and allowlist coverage. For a live
remote check, start a bounded Pi task from a new terminal in the existing native
SSH workspace, use its inherited socket/terminal identity, and observe the
resulting split in native Mac cmux. A CLI exit code alone does not establish
that the Mac view changed.

Rollback only the receipt-owned files after checking for subsequent edits.
Close only resources created by the verification. No owner, agent, service,
network, authorization-policy or runtime restart belongs to this operation.

## Live result — 28 November 2026

Official bundles and the separate adapter were published selectively on Mac and
x1-dev with per-file recovery receipts; model settings were preserved. The 43
selected source tests passed, with one platform test skipped. A bounded Pi 1.7.0
process (read/bash tools, extensions disabled) ran in a new terminal of the existing BS remote workspace, read the official core and
workspace skills plus the adapter, and created exactly one right split through
its inherited Linux caller route. Its immediate Linux inventory check passed.

The requested native Mac split **did not pass**. Native accessibility inspection
showed the same two panes; the new terminal appeared as a tab. Later remote
inventory showed that terminal in the original caller pane. The workspace's
existing browser preview is local-only (Linux inventory contained terminal tabs
only). The pinned upstream `Workspace+CloudLayoutProjection.swift` explicitly
skips daemon geometry when native panels include local views. This is consistent
with the observed result; concurrent user cmux use was also reported during the
test, so this is not an isolated race reproduction.

A purely remote workspace or a Mac-side controller needs separate verification.
No runtime patch, native socket forwarding, policy relaxation, browser removal,
service restart or running-session reload was used to force the result.

The two idle test terminals were closed by their exact recorded resource IDs.
All four pre-existing Linux tabs and all eleven sampled Pi/cmux/tmux process
start identities were preserved. Cleanup was verified through resource inventory;
the user's native view had moved to another workspace, and it was not switched
back for another screenshot.

The final read-only shared apply check reported only settings drift. A selected
comparison isolated it to package metadata already present in the pre-task Mac
backup; this task left that metadata unchanged. The skill allowlist matches
source exactly, and the official installed file hashes passed on both targets.
No broad apply was run to clear unrelated package drift.
