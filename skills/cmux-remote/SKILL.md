---
name: cmux-remote
description: Targeted adapter for Pi inside native cmux SSH on Linux. Resolve its inherited cmux-tui caller pane before layout changes or preview creation. Also records this harness's Mac versus shared-browser destination preference.
---

# Native cmux SSH adapter

The official `cmux`, `cmux-workspace` and `cmux-browser` skills own cmux
behavior. Their Mac CLI examples use a different API from Linux cmux-tui.
This adapter supplies only that transport mapping and the destination preference.

## Resolve the Linux caller

Use this route when Pi runs inside native Mac cmux SSH. Linux resources can
appear in the connected Mac workspace. A remote pane receipt alone does not
prove a native Mac split. Do not forward the native Mac socket or change socket
authorization.

```bash
set -eu
C="$HOME/.local/bin/cmux-tui"
S="${CMUX_TUI_SOCKET:-${CMUX_MUX_SOCKET:-}}"
: "${CMUX_TUI_TERMINAL_ID:?Missing owning terminal identity}"
[ -x "$C" ] && [ -n "$S" ] && [ -S "$S" ]
"$C" --socket "$S" --json session current ping
PANE="$(
  "$C" --socket "$S" --json tab list |
  python3 -c '
import json, os, sys
rows = [r for r in json.load(sys.stdin)
        if r.get("content_kind") == "terminal"
        and r.get("content_id") == os.environ["CMUX_TUI_TERMINAL_ID"]]
if len(rows) != 1 or not rows[0].get("pane_id"):
    raise SystemExit("No unique owning pane")
print(rows[0]["pane_id"])
'
)"
```

For a requested split, check `"$C" help pane` and use the resolved pane:

```bash
"$C" --socket "$S" --json pane "$PANE" split --right
```

`--down` is also supported by the reviewed helper. Save the receipt and re-query
the layout before further actions; inspect after a timeout before retrying a
mutation. Linux resource IDs differ from Mac `surface:N` refs. Use the official
workspace skill's additive layout and caller-scoping rules; preserve existing
panes and running owners. Prefer an existing helper pane for previews.

If socket or terminal identity is missing, report the exact missing route.
Plain SSH can lack the owning session identity. Do not read another process's
environment, guess a session, or silently target the visually focused workspace.

## Verify the native result

Observed on 28 November 2026 with cmux 0.65.2 (111): in a workspace containing
remote terminals and a local-only browser preview, a Pi-created Linux split
appeared as another Mac tab; the native two-pane layout stayed unchanged.
The new Linux pane was subsequently flattened into the caller pane. Upstream
[layout projection](https://github.com/manaflow-ai/cmux/blob/9d01f956c51cd895e10e7d56b6dd7b5f6fcce625/Sources/Surfaces/Workspace%2BCloudLayoutProjection.swift)
explicitly preserves native geometry when local views are present.

For such a mixed workspace, report that layout boundary and use a Mac-side
controller for a native split. Do not repeat remote split mutations or claim
success from the Linux receipt. A purely remote workspace needs its own visible
verification; this test did not certify it. Never remove an existing local view
to make remote layout apply.

## Browser destination

From local Mac Pi, an unspecified open/show-page request defaults to native
cmux. An explicit browser or existing tab takes precedence. Use `shared-browser`
only for requested Linux/shared Chrome; a noVNC pane is a viewer of that browser.
Ask when the intended destination is ambiguous; never silently switch it.

For Linux HTML previews in the Mac workspace, use the existing bounded loopback
server and resource-creation recipe in
[artifact delivery](../teach/references/artifact-delivery.md), independently of
teach mode. Full native browser inspection uses the Mac-side API. State which
destination was actually verified.
