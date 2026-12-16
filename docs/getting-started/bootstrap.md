# Bootstrap Runbook

Status: Shared Mac/Linux baseline; deployment evidence in the shared-sync operation

This installs Pi on the host you select in T3 Code. It does not install T3
Code, link machines or require cmux. Once published, [start a Pi thread](first-real-project.md)
in the target project. Set up [machine delegation](../guides/pi-harness-workflow-manual.md#delegation-between-machines)
only if you need an agent on one host to work with another.

## Shared Runtime

The shared profile pins Pi `1.10.0`, which requires Node `>=22.19.0`. Keep live
credentials, package installation state, and sessions host-local; Git carries
the reproducible settings and profile.

## macOS Workstation

```bash
mkdir -p ~/Projects
cd ~/Projects
git clone <repo-url> pi_harness_setup
cd pi_harness_setup
npm install -g --ignore-scripts @earendil-works/pi-coding-agent@1.10.0
# Optional terminal and review tools, not T3 Code prerequisites
brew install neovim hunk
```

Continue with [Apply Pi Config](#apply-pi-config) below.
Select this checkout in the intended T3 environment. See the
[mobile guide](../guides/mobile-access.md) for the optional phone path.

## Ubuntu Homelab

For a new Ubuntu x86_64 checkout, the bootstrap installs checksum-pinned
Node and version-pinned Pi and Hunk without replacing the distro Node runtime:

```bash
git clone https://github.com/Hong-yiii/pi_harness_setup.git ~/pi_harness_setup
cd ~/pi_harness_setup
bash scripts/bootstrap-ubuntu-homelab.sh
export PATH="$HOME/.local/bin:$PATH"
```

Continue with [Apply Pi Config](#apply-pi-config) below.

Pi `/login` is a separate interactive checkpoint; credentials must not enter
Git or chat. See the [Ubuntu runbook](../operations/ubuntu-homelab-setup.md)
for validation and recovery.

Hunk needs no account or initial config. Start with `hunk diff`; see
`docs/guides/hunk.md` for daily use and agent-assisted review.

## Apply Pi Config

On either host, **including a first install**, preview from the repository root:

```bash
node scripts/apply-pi-setup.mjs --check
```

If the launch environment sets `XDG_CONFIG_HOME`, use the [managed directory
instructions](../operations/shared-harness-sync.md#validate-and-apply). Review
all `RETIRE` entries: a matching shared file can belong to another agent. An
exception is not permission to proceed. After reviewing `DRIFT:`, run
`node scripts/apply-pi-setup.mjs`, then repeat `--check` and the native loader.

The script checks the common runtime pin, installs only missing package pins,
publishes the selected repo skills plus the enabled bundled BTW skill, global guidance,
agents/prompts, subagent defaults/capacity and Open TUI enablement. It enforces
neon-sakura with one UI owner, preserves unrelated settings/packages/files, and
writes private timestamped backups. Host-peer compatibility and bundled plan
mode are checked separately from package versions. Former managed discovery files move into the private backup.

For existing installations, use [Shared harness sync](../operations/shared-harness-sync.md).
Start with `node scripts/apply-pi-setup.mjs --check`; a Git pull or `/reload`
alone does not deploy changes. Never rerun a full bootstrap just to refresh
assets or copy credentials/session state between machines.

For standalone terminal use, optionally enable the native-worktree helper in zsh:

```zsh
source ~/.config/pi_harness_setup/piwt.zsh
```

Add that line to `~/.zshrc` after trying it interactively.

## Extension Layer

Current extension choices are documented in `pi/agent/extensions/README.md`.

Do not add packages during normal project work. Accumulate the idea in the
current plan review and change the harness as a reviewed batch.

## Validate

```bash
pi --version
# If you installed Hunk:
hunk --version
hunk skill path
pi --help | rg -- '--plan'
pi list
node scripts/apply-pi-setup.mjs --check
node scripts/check-pi-children.mjs "$HOME/.pi/agent/npm/node_modules"
```
