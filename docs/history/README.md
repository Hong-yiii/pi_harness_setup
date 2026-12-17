# History

Start with the [live checks](2026-12-17-live-evals.md) following the
[three-machine T3 rollout](2026-12-17-t3-rollout.md).
The cmux workflow is **deprecated** under [ADR 0017](../decisions/0017-t3-daily.md).
The logs below preserve the results of earlier experiments, not current setup instructions.

## Maintenance Records

- [`2026-10-16-cmux-maintenance.md`](2026-10-16-cmux-maintenance.md) — shared-browser publication and verified cmux 0.65.2/helper cutover; manual evidence and failed automated-gate limits.

## Rollouts

- [Three-machine T3 rollout, 17 December 2026](2026-12-17-t3-rollout.md) — publication, six directed links, live calls and remaining checks.
- [Portable Pi acceptance, 16 December 2026](2026-12-16-portable-pi-acceptance.md) — actual reader and reviewer results, headless CLI exit limitation, and unverified phone checks.
- [`homelab-linux-rollout-plan.md`](homelab-linux-rollout-plan.md) — executed Ubuntu homelab rollout; later Mac control-plane steps were superseded.

## Trials

- [Delegation-first Pi vs Codex CLI, 17 December 2026](2026-12-17-delegation-trial.md) — ordinary requests, parent work, elapsed time and independent outcome checks.

- [`2026-10-15-linux-browser-trial.md`](2026-10-15-linux-browser-trial.md) — same-browser proof of concept and measurements; superseded by the service.

- [`2026-08-27-native-cmux-ssh-pilot.md`](2026-08-27-native-cmux-ssh-pilot.md) — evidence for the former ADR 0013 native cmux SSH workflow, superseded by ADR 0017.
- [`2026-08-27-cmux-tui-remote-pilot.md`](2026-08-27-cmux-tui-remote-pilot.md) — successful technical pilot that was rejected as the daily control surface.

Current instructions live under [`../getting-started/`](../getting-started/), [`../guides/`](../guides/), and [`../operations/`](../operations/).

> **Agent hint:** treat these files as evidence. Correct broken links or factual transcription errors, but record new operational truth in an active guide, operation, current plan, or ADR.
