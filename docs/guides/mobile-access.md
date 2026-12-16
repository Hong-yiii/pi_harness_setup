# T3 from a phone

Use the intended environment's existing Tailscale HTTPS endpoint first.
Confirm the target environment, certificate and thread before acting. Pair
privately. Do not post QR codes or pairing links. Keep the current listener
and existing HTTPS routes unchanged. Never enable a public endpoint.

Use T3 Connect deliberately for backup and push. T3 [can switch routes](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/remote-access.md); a fallback reply does not pass the private-route test. Check **In use** during the turn. A Tailscale route discovered through Connect may still depend on Connect for authentication; pair it directly before testing it as an independent route.

A phone route does not authorize [agents on one T3 server to act on another](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/outside-agents.md). A **Read only** machine link can inspect projects and threads, not launch or message an agent. Use **Supervised** for delegation with approval prompts. Enter a link code only in the intended pairing UI, not in a thread. No machine link is needed to use an existing SSH connection.

## Acceptance — Untested

Open a disposable thread on the phone. Verify an inline artifact at phone
width, send one harmless instruction, then reconnect and confirm the same
thread and result. For the [separate push test](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/mobile-notifications.md), check Connect on the host and phone, host activity publication and phone notification permission; observe the notification and its approval separately. Revoke test
pairings after use. No successful phone or push test is implied by a
desktop HTTPS check.
