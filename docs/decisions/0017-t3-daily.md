# 0017. T3 daily control and scoped Pi delegation

Accepted for implementation on 16 December 2026. Supersedes the control and
browser choices in [0013](0013-adopt-native-cmux-ssh-as-primary-homelab-control-plane.md)
and [0016](0016-use-a-service-owned-shared-browser.md). Retains [0015](0015-enforce-cross-host-harness-parity.md)
for portable publication and local private state.

## Decision

T3 holds the project thread and renders inline reports. The Pi parent does
ordinary work and delegates only scoped, foreground Kimi tasks. Independent
writers require separate real checkouts. Use an explicitly selected Codex
specialist for browser control, desktop work or distinct native search
evidence. A missing capability stops that part of the task. No alternate
controller or agent CLI. Phone access uses private Tailscale HTTPS with T3
Connect explicitly available for backup and push.

## Why these checks

Lauren Tan's pstack [correct](https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md)
and [Make it yours](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/09-make-it-yours.md)
inspired removing obsolete entry points and reproducing past mistakes at the
boundary where they occur. No plugin pack or transcript mining is required.

| Failure | Enforcement |
| --- | --- |
| Hidden skill, extra shell or nested agent | Strict role definitions and resolved launch contract checked before execution |
| Background or alternate writer | Foreground single child, isolated worker tool turn, no script launches |
| Unverified early success | Explicit attested read-only or checked writer acceptance. A synthetic child returning only “done” must fail in every role |
| Unintended search provider or summarizer | One provider allowlist, raw workflow and call guard in parent and researcher |
| Former hooks or skills still discovered | Read-only drift check, reversible retirement and native loader smoke |

These guards cover Pi tool events. They cannot police arbitrary shell code,
unrelated processes, trusted extensions or external SDK callers. Provider
selection in a T3 host is enforced here only when the call traverses Pi's
tool event boundary. A human or parent still verifies the actual target,
independence of sources and semantic quality of the evidence.

## Recovery

Use [shared sync](../operations/shared-harness-sync.md). The former browser
service and its private profile stay untouched. The archived client in
`automation/legacy` exists for historical protocol tests only.
