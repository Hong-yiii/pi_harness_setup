# Refresh Pi through the T3 API

Use this after [publishing and checking the profile](shared-harness-sync.md)
when the owner wants to keep an existing T3 conversation. T3 releases the
idle Pi process. **The next normal message in that thread starts Pi again**
with the saved session. In-memory extension state and prompt cache hits
aren't guaranteed.

Tested on the Linux development host with T3 Code 0.1.16, orchestration
protocol 2 and Pi 1.10.0. See the [detach evidence](../history/README.md#rollouts).
This is the T3 client's WebSocket protocol. For another build, verify the
installed client's `EnvironmentCommands.stopThreadSession`, RPC schemas and
`t3 auth session issue --help` before using it. Other versions are **Untested**.

**Manual path.** In an idle thread, open the command palette with Cmd+K or
Ctrl+K and select **Restart agent session**. Standalone interactive Pi also
supports `/reload`. Never send it as a T3 model prompt or inject terminal
input. Avoid `/clear`, fresh context, thread interruption, settling, signals
and service restarts. None is needed for this procedure.

## Identify one idle session

1. Work from a separate control thread on the intended host as the account
   running T3. Confirm the requested environment, thread and checkout.
   Record the original process ID and start time, provider session ID, active
   provider thread ID, latest run and saved Pi reference privately. Use
   metadata only. Keep messages, paths, command lines and tokens out of logs.
2. Use `t3_thread_list` across projects including subagents. Check the target
   and its children for active, waiting or queued runs, pending requests and
   background tasks. Inspect Pi's project `.pi/tasks/*/*.json` status fields,
   async subagent status and process descendants. **A completed turn can
   still own a running test.** Distinguish idle language servers from work.
3. Match the active Pi provider thread to its session and process using the
   working directory and start time. Require a strong `nativeThreadRef` to an
   existing, nonempty, account-owned Pi session file. Stop on ambiguous
   identity, shared ownership, unsaved work at risk or missing evidence.
4. Skip stopped or already detached sessions. Leave a replacement process
   alone. For busy sessions, wait only within the requested window and
   check again. In the Linux rollout two quiet samples three minutes apart
   were followed by a final immediate check. A monitor must never detach.

On 0.1.16, open the local `userdata/statev2.sqlite` **read-only** for
metadata checks. Match the thread's `active_provider_thread_id` in
`orchestration_v2_projection_threads` to the provider thread in
`orchestration_v2_projection_provider_threads`. Use its `provider_session_id`
and the corresponding `orchestration_v2_projection_provider_sessions` row.
In `payload_json`, the provider thread has `nativeThreadRef.nativeId` (the
saved file path on this host) and the session has `cwd` and `createdAt`.
Capture the four identifiers as `target` in the example below. Keep the
process identity, file identity and run count for the independent checks.
The following query must return only the requested thread before detach
and no rows afterwards. Bind the original provider session ID to `?`.

```sql
SELECT thread_id
FROM orchestration_v2_projection_provider_session_bindings
WHERE provider_session_id = ?
```

## Authenticate locally

Use existing authorized API access when available. If a temporary token is
needed, confirm the owner permits issuing one. Prior approval for one
rollout doesn't carry over. Wait until the target is idle before issuing it.
Use the same local T3 base directory for issue, connection and revoke.

For Node, capture the CLI result in memory with `execFileSync` from
`node:child_process`. Suppress raw subprocess output and exceptions. Never
paste the token into a command, URL, chat, file or receipt.

```js
async function withLocalAccess(execFileSync, useToken) {
  function auth(action, ...args) {
    try {
      const output = execFileSync("t3", ["auth", "session", action, ...args], {
        encoding: "utf8", stdio: ["ignore", "pipe", "pipe"]
      })
      if (action === "issue") return JSON.parse(output)
    } catch {
      throw Error("Check local T3 auth session " + action)
    }
  }
  const { sessionId, token, scopes, expiresAt } = auth(
    "issue", "--ttl", "5m", "--scope", "orchestration:read",
    "--scope", "orchestration:operate", "--json"
  )
  if (!sessionId) throw Error("Missing temporary auth session ID")
  try {
    const remaining = Date.parse(expiresAt) - Date.now()
    if (!token || !(remaining > 0 && remaining <= 300000)) throw Error("Unexpected token lifetime")
    if (scopes.length !== 2 || !scopes.includes("orchestration:read") ||
        !scopes.includes("orchestration:operate")) throw Error("Unexpected scopes")
    return await useToken(token)
  } finally {
    auth("revoke", sessionId)
  }
}
```

Revoke only the temporary **auth session** created here. Its ID is distinct
from the **provider session** below. Confirm revocation even on error. If
revocation fails, retry that ID and report any unresolved expiry privately.
If issue returns an unreadable result, check `t3 auth session list` privately
before retrying. Never guess which session to revoke.

## Read, recheck and detach once

Read the local origin from the running server's `userdata/server-runtime.json`.
Verify the loopback listener belongs to that T3 instance. Connect to
`/ws?orchestrationProtocol=2` on that origin using WebSocket and an
`Authorization: Bearer <token>` upgrade header. The Linux check used Node
with Undici's `WebSocket`. Close the socket in a `finally` block inside
`useToken`. Bound each request with a timeout.

Send JSON frames shaped like `{_tag: "Request", id, tag, payload, headers: []}`
with unique numeric IDs. Match the reply's `requestId` to `id`. Accept only
`_tag: "Exit"` with `exit._tag === "Success"`. The result is `exit.value`.
The following example assumes that transport as `rpc(tag, payload)` and a
host-specific `stillIdle` that repeats the checks above. Require a literal
`true` and abort on any change. T3 checks session ownership at dispatch,
but the idle check and detach are separate operations. Coordinate with the
owner to avoid new work in that interval.

```js
async function detachPi(rpc, target, stillIdle) {
  const { threadId, providerSessionId, providerThreadId, nativeId } = target
  const read = () => rpc("orchestration.getThreadProjection", {
    threadId, fields: ["providerSessions", "providerThreads"],
    acceptPrunedOffWindowMessages: true
  })
  function verifyThread(p) {
    const active = p.providerThreads.find(t => t.id === providerThreadId)
    if (p.thread.id !== threadId || p.thread.activeProviderThreadId !== providerThreadId ||
        active?.driver !== "pi" || active.status !== "idle" ||
        active.nativeThreadRef?.strength !== "strong" || !nativeId ||
        active.nativeThreadRef.nativeId !== nativeId) throw Error("Pi thread changed")
    return active
  }
  const before = await read()
  const active = verifyThread(before)
  const live = before.providerSessions.filter(s => !["stopped", "error"].includes(s.status))
  if (live.length !== 1 || live[0].driver !== "pi" || live[0].status !== "ready" ||
      live[0].id !== providerSessionId || active.providerSessionId !== providerSessionId)
    throw Error("Unexpected provider session")
  if (await stillIdle(target) !== true) throw Error("Idle check failed")
  await rpc("orchestration.dispatchCommand", {
    type: "provider-session.detach", commandId: crypto.randomUUID(),
    threadId, providerSessionId, reason: "client-requested"
  })
  const after = await read()
  verifyThread(after)
  if (after.providerSessions.some(s => s.id === providerSessionId && s.status !== "stopped"))
    throw Error("Detach unconfirmed")
}
```

## Verify and report

Check that the old process exited, the target binding disappeared, the
saved file identity and native reference match, and the run count did not
increase. An old session row can still say `ready` after its binding is gone.
If the socket drops or the result is unclear, re-read the projection and
process metadata before deciding anything. Never retry against a replacement.

Report **detached, awaiting next message**, **already released**, **replaced**
or **deferred** per target. Include remaining work and temporary access
cleanup. Send no test prompt. Verify actual resume and loaded resources on
the next authorized turn before claiming the new profile ran in that thread.
