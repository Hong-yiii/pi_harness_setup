# Versioned Skills

This directory contains the general skills selected for this harness. The apply
script copies them into `~/.agents/skills` so Pi and compatible agent harnesses
can share them.

Seven skills are pinned from `mattpocock/skills` at commit
`694fa30311e02c2639942308513555e61ee84a6f` because the upstream collection later
renamed or removed several selected skills. Review upstream changes deliberately
before refreshing them.

The same eleven repo skills are published on Mac and Linux. The shared package
profile additionally enables `pi-btw@0.8.0`'s bundled `btw` skill; it remains in
the installed package, not a duplicated source copy here. Use `/btw:ask` for
read-only side questions while main works. Check discovery with the shared-sync
operation; pulling the repository alone does not publish resources.

Local additions:

- [t3-orchestration](t3-orchestration/SKILL.md): parent routing across local providers and trusted linked machines. The local `diagnose` and `handoff` adaptations point here for host-specific tasks.
- `teach`: manual teaching and review with [inline T3 Code delivery](teach/references/artifact-delivery.md).
- `prove-outcome`: check what the caller actually receives.
- `correct-pattern`: manual review of recurring or costly mistakes.

The former `cmux-browser` and `shared-browser` skills are deprecated, not
part of the [published profile](../pi/package-profiles/lean-default.json).
Use [T3 Code specialists](../docs/guides/pi-harness-workflow-manual.md#research-and-ui-specialists)
for browser checks. Pi subagents do not inherit this skill catalog.
