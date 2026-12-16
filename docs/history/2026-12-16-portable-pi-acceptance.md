# Portable Pi acceptance · 16 December 2026

Tested revision: [`90d2293`](https://github.com/Hong-yiii/pi_harness_setup/commit/90d2293993a45438c5331eb0566f7ccd1419bca7), Pi 1.10.0. These are observations from the release candidate, not a merge approval or a claim about every account. Host names, account status, recovery receipts and raw session output stay out of this repository.

| Check | Observed | Limit |
| --- | --- | --- |
| Installation | [Ubuntu and macOS CI](https://github.com/Hong-yiii/pi_harness_setup/actions/runs/49799753934) passed. On tested macOS and Linux accounts the native loader recognized the deployed skills; a second apply wrote nothing. | A staging rehearsal is not live publication. Git checkout and Pi publication are separate. |
| Skill selection | In the [parcel exercise](../../tests/fixtures/parcel/README.md), a fresh reader opened `prove-outcome` for the archive question but not the lookup. Both the enabled reader and a no-skill baseline ran the unpacked archive and observed the missing template; both answered the lookup without packing. Explicit `/skill:correct-pattern` counted duplicate reports of one typo as one incident. | A tie on task success, not evidence of a general improvement. The separate automated fixture also checks the corrected archive. |
| Delegation | All five synthetic children exposed the intended tools without personal skills and rejected a bare “done.” A fresh, authenticated Kimi reviewer independently read the assigned fixture and returned an attested report with the expected witness. | One live read-only reviewer is not five live roles, an account-wide login test, or GitHub approval. A report's structure alone does not verify its conclusions. |
| Headless completion | A deterministic provider returned its reply and emitted `agent_settled`. With the normal extensions, the JSON CLI still had not exited at 30 seconds. In disposable profiles, Lens 3.8.74 alone reproduced the delayed exit; without extensions the same fixture exited normally. | Record the response, settled event and process exit separately. The underlying handle and impact on T3 RPC are unverified. Do not disable Lens on live accounts based on this probe. |

T3 browser navigation and inline HTML were observed separately from the Pi CLI trials. Native desktop control, owner phone pairing and steering, Connect fallback/push, and unattended recovery have **not passed acceptance**. A working HTTPS endpoint, an environment link, or a settled CLI turn does not prove any of them. Use the [phone acceptance procedure](../guides/mobile-access.md) for that evidence.

## Post-merge observations

The following summarizes subsequent operator and setup reports on 16 December
2026 (UTC), not a rerun of the candidate checks above.

- **Source:** clean release checkouts matched [the merged tree](https://github.com/Hong-yiii/pi_harness_setup/commit/e45e28bffe5908737a5df1f840d0c018239ff4ee) on five machines. That sync did not apply Pi or restart services. A fresh T3 thread is still needed to verify the launcher on each account.
- **History:** ten conversations imported on two Linux environments opened in T3. They appeared under **Settled**. Other existing checkouts registered without cloning but had no eligible conversations. This was not a history backup or a thread handoff. See [finding existing work](../guides/pi-harness-workflow-manual.md#find-existing-work).
- **Mobile:** the operator reported pairing. Host checks confirmed Tailscale HTTPS reachability, Connect sign-in and activity publishing on three machines. Phone steering on an identified route, fallback, background push delivery, approval and reconnect remain **Untested** end to end.
