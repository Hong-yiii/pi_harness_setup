# Package ownership and upgrade gate

Use [shared sync](shared-harness-sync.md) to publish the
[profile](../../pi/package-profiles/lean-default.json). Always review the
released tarball, permissions, install scripts, tool schemas, direct peers,
native loader and rollback before changing a pin.

- [Subagents 0.90.0](https://www.npmjs.com/package/pi-subagents/v/0.90.0)
  replaces 0.40.0. The released changelog covers [child trust](https://github.com/nicobailon/pi-subagents/issues/2569)
  and [extension-added skill leakage](https://github.com/nicobailon/pi-subagents/issues/2540).
  The parent uses eager direct calls, user scope, fresh context and explicit
  acceptance. Disable scheduled runs, automatic resume, missions, workflow
  scripts, bundled roles, prompts, skills and slash launchers.
- [Web Access 0.48.0](https://www.npmjs.com/package/pi-web-access/v/0.48.0)
  replaces 0.17.1. The [managed config](../../pi/agent/web-search.json)
  exposes four direct tools from the start. Set both provider selectors and
  the allowlist to Exa. Remove obsolete multi-provider searchRouting during
  merge because the package validates it even when inactive. Preserve local
  keys. Exa can use its keyless service or a configured account, which can
  incur charges. No automatic provider switching, cookies, curator or summary
  generation. Keep browser cookie environment opt-ins unset. HTTP page
  extraction is restricted to direct fetch. Avoid media, private repositories
  and private data. The package has specialized handlers for these inputs.
- Lens stays on 3.8.74. Only its manifest needs a dependency-to-peer repair
  for TypeBox and Pi TUI. The launcher keeps standalone Lens commands bound
  to Pi. Web and Subagents ship their peers, including Subagents' pi-ai
  floor of 1.2.0. Never broaden this range. The check rejects native shadow
  copies and validates host TUI identity and native argument schemas.

## Isolated evidence

With Pi 1.10.0 the released tools loaded and the public keyless search for
Pi skills returned Exa results including [Pi skills](https://docs.pi.dev/latest/skills).
An explicit disabled provider was rejected. Synthetic foreground child
requests exposed the intended tools and rejected completion without reports.
These isolated observations do not establish live Kimi quality, account availability or T3 UI behavior. The [separate release evidence](../history/2026-12-16-portable-pi-acceptance.md) records one authenticated reviewer and the observed Lens headless-exit limitation.
