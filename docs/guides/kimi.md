# Kimi Code in Pi

Use Pi's `kimi-coding` provider for Kimi Code subscriptions. As of 16 December
2026, the shared profile selects GPT-6.3 Astra with high thinking for new
installations and Kimi K3.1 Pro with Pi medium thinking for subagents.
[Shared harness sync](../operations/shared-harness-sync.md) covers the native
Astra catalog and the separate steps for switching an existing account.

On 16 November 2026, Pi 1.5.2 passed native catalog and nine fresh-context
launch checks on Mac and Linux. Mac live Kimi/Pi-medium inference passed.
Linux Kimi inference was pending then. The [December rollout](../history/2026-12-17-t3-rollout.md)
verified live K3.1 Pro inference on the temporary Linux development host and a
live Mac scout. The [homelab follow-up](../history/2026-12-17-live-evals.md#live-roles-and-patch-replay)
verified all five roles with live inference, including two isolated workers.

## Add the missing model

`pi update --models` refreshes catalogs without upgrading Pi or extensions.
The isolated refresh on 16 November 2026 still lacked `k3.1-pro`, so the Mac setup
added the entry below to its previously absent `~/.pi/agent/models.json`.
The credential-free entry is now versioned in `pi/agent/models.json`; the shared
apply script merges managed models by provider/ID, preserving unrelated models
and private provider configuration. Normal apply still requires the reviewed
runtime pin (now 1.10.0). This preserves the explicitly tested Anthropic-compatible
model entry; it does not silently migrate it to the newer built-in Kimi Chat
Completions path.

```json
{
  "providers": {
    "kimi-coding": {
      "models": [
        {
          "id": "k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "api": "anthropic-messages",
          "baseUrl": "https://api.kimi.com/coding",
          "reasoning": true,
          "input": ["text", "image"],
          "contextWindow": 1048576,
          "maxTokens": 32768,
          "thinkingLevelMap": {
            "off": null,
            "minimal": null,
            "low": "low",
            "medium": "high",
            "high": "high",
            "xhigh": null,
            "max": "max"
          },
          "compat": {
            "forceAdaptiveThinking": true,
            "allowEmptySignature": true
          }
        }
      ]
    }
  }
}
```

The context size requires an eligible plan (Max qualifies). `maxTokens: 32768`
is a conservative per-response cap chosen here, **not a verified service maximum**.
Adaptive thinking and empty-signature compatibility follow Pi's existing K3
entry. Kimi supports low/high/max effort and officially maps third-party
`medium` to `high`. The explicit mapping above keeps Pi's requested `medium`
selection while sending API effort `high`; it is not a distinct native medium
or a lower-cost guarantee. No custom authentication headers or client-identity
spoofing are added.

## Shared defaults

```json
{
  "defaultProvider": "openai-codex",
  "defaultModel": "gpt-6.3-astra",
  "defaultThinkingLevel": "high",
  "subagents": { "defaultModel": "kimi-coding/k3.1-pro:medium" }
}
```

Daily child calls pin `kimi-coding/k3.1-pro:medium`. Pi requests medium
thinking. The managed model maps that level to high API effort. Fork
context and per-call model substitution are blocked.

Before launch, the guard requires one exact available model that supports
Pi medium. It gives the released resolver model metadata, provider names
from the full catalog, the current parent ID and the session's scoped IDs.
Pi Subagents expands `scoped` only when a scope rule uses that token. The
managed allowlist names Kimi directly. If the model cannot be verified,
check availability and project settings. Role listing and ordinary local
reads remain available.

Normal apply preserves existing parent choices, including per-model thinking
preferences. Start a new session to verify an updated main default. Resumed
sessions can retain their recorded model. Leave active sessions running
and wait for background work to finish before using `/reload`.

## Authenticate privately

Inside Pi, run `/login kimi-coding`. The installed provider offers subscription
sign-in and API-key authentication. Kimi's documented third-party route is a
**Kimi Code API key** from the [console](https://www.kimi.com/code/console), not a
Moonshot platform key. Enter it only in Pi's credential prompt, never in chat,
Git, shell arguments or this repository. Credentials remain local to each host.

The configuration retains Pi's built-in `api.kimi.com` endpoint. Kimi also
documents `https://api.kimi.ai/coding/` for overseas Anthropic-compatible access;
regional/account acceptance has not been tested here.

## Verify

Use the [publication checks](../operations/shared-harness-sync.md) first.
A live child needs an account-local login. Verify one bounded task and
inspect its evidence. Do not infer tool access or quality from a greeting.

Sources: [Kimi model IDs, effort, plans and cache guidance](https://www.kimi.com/code/docs/en/kimi-code/models),
[Pi model configuration](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md).
