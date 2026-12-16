# T3 Code from a phone

Pick the [environment that owns the thread](pi-harness-workflow-manual.md#find-existing-work).
The phone is a client. Pi runs on the selected host, which must stay awake
and online. The diagrams use two example hosts.

[Three hosts passed setup checks](../history/2026-12-16-portable-pi-acceptance.md#post-merge-observations)
for Tailscale HTTPS, Connect sign-in and activity publishing. Pairing was
reported complete. The phone-side checks below remain **Untested**.

![A phone can reach the same T3 host through Tailscale HTTPS or T3 Connect. Background alerts travel from the host via Connect to the phone.](../assets/t3-access.svg)

## Tailscale HTTPS · preferred route

1. Confirm the phone and host are on the intended private network. Use the
   host's existing Tailscale HTTPS endpoint. Verify the certificate and the
   environment name before pairing. Do not change listeners or expose a
   public endpoint.
2. Pair privately in T3 Code. Treat QR codes, pairing links and codes as
   credentials. Never send them in chat or commit them.
3. In **Settings → Environments**, inspect the host's routes. A Tailscale
   route learned through Connect can still use Connect to sign in. Choose
   **Pair directly** on that route before relying on it independently.
4. Open the intended thread and check **In use** during a turn. T3 can
   [switch between routes](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/remote-access.md#reach-one-machine-several-ways).
   A reply over Connect does not verify the private path.

## T3 Connect · backup access and push

For [backup access](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/remote-access.md#t3-connect-recommended),
use the same Connect account on the host and phone. Confirm the selected
host and thread before acting. **Enabling Connect adds a remote-access
route**, not just notifications. Approve only the intended machines. Changing
the route does not move the work.

For [background notifications](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/mobile-notifications.md),
Connect sign-in is required on both devices even if the interactive route is
Tailscale. Enable **Publish agent activity** under **Sharing & access** on the
host and **Device Notifications** on the phone. Check OS permission too.
Publishing activity is a separate choice from pairing for private access.

## How the machines fit together

![The client selects a Mac or Ubuntu T3 environment. A separate, directional link allows agent delegation or a thread move.](../assets/pi-harness-architecture.svg)

Reading a Mac thread from a phone doesn't give the Mac agent access to
Ubuntu. For that, use a separate [machine link](pi-harness-workflow-manual.md#delegation-between-machines).
Delegating a check keeps the parent thread on the Mac. A handoff moves the
work to Ubuntu. Neither is necessary to reconnect from a different device.

## Phone acceptance — Untested

Use a disposable thread. Record each observation separately, without device
identifiers, private URLs or pairing material.

| Check | What counts as evidence |
| --- | --- |
| Private turn | Tailscale HTTPS is **In use** while a harmless instruction receives a reply. An inline report fits the phone screen. |
| Reconnect | Reopen the same thread and confirm its previous result and a new reply. |
| Backup | With Connect deliberately selected and **In use**, confirm a reply in that same thread. |
| Push | Background the phone app, trigger a harmless approval request and observe the alert. Open it and verify the request and the approval outcome separately. |

Revoke disposable pairings after testing. A desktop HTTPS check is not a
phone test, and a notification is not an approval.
