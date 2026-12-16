#!/usr/bin/env bash
set -euo pipefail

readonly NODE_VERSION="24.20.0"
readonly NODE_SHA256="2f2c0da162318f0de47665410c7c8c2ed3d36c8f3105de4bbc61176c70a7cbf2"
readonly HUNK_VERSION="0.20.0"
readonly SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
readonly REPO_ROOT="$(cd -- "$SCRIPT_DIR/.." && pwd)"
readonly NODE_ARCHIVE="node-v${NODE_VERSION}-linux-x64.tar.xz"
readonly NODE_URL="https://nodejs.org/dist/v${NODE_VERSION}/${NODE_ARCHIVE}"
readonly SHASUMS_URL="https://nodejs.org/dist/v${NODE_VERSION}/SHASUMS256.txt"
readonly NODE_ROOT="$HOME/.local/opt/node-v${NODE_VERSION}-linux-x64"
readonly NODE_MARKER="$NODE_ROOT/.pi-harness-node-archive.sha256"
readonly LOCAL_BIN="$HOME/.local/bin"
readonly TIMESTAMP="$(date -u +%Y%m%dT%H%M%SZ)"
readonly BACKUP_DIR="$HOME/.config/pi_harness_setup/backups/$TIMESTAMP"

die() {
	printf 'error: %s\n' "$*" >&2
	exit 1
}

require_command() {
	command -v "$1" >/dev/null 2>&1 || die "required command is missing: $1"
}

install_managed_link() {
	local source="$1"
	local destination="$2"

	if [[ -L $destination ]]; then
		[[ $(readlink "$destination") == "$source" ]] ||
			die "refusing to replace existing symlink: $destination"
		return
	fi
	[[ ! -e $destination ]] || die "refusing to replace existing path: $destination"
	ln -s "$source" "$destination"
}

[[ $# -eq 0 ]] || die "usage: $0"

[[ $EUID -ne 0 ]] || die "run this as the homelab user, not root"
[[ $(uname -s) == "Linux" ]] || die "this bootstrap supports Linux only"
[[ $(uname -m) == "x86_64" ]] || die "this bootstrap currently supports x86_64 only"
[[ -r /etc/os-release ]] || die "cannot identify Linux distribution"

# shellcheck source=/dev/null
source /etc/os-release
case "${ID:-}" in
ubuntu | debian) ;;
*) die "supported distributions are Ubuntu and Debian; found ${ID:-unknown}" ;;
esac

for command in awk curl git ln mktemp mv readlink sha256sum sort tail tar xz; do
	require_command "$command"
done

mkdir -p "$HOME/.local/opt" "$LOCAL_BIN"

tmp_dir="$(mktemp -d)"
trap 'rm -rf "$tmp_dir"' EXIT

curl --fail --silent --show-error --location "$SHASUMS_URL" --output "$tmp_dir/SHASUMS256.txt"
published_sha="$(awk -v archive="$NODE_ARCHIVE" '$2 == archive { print $1 }' "$tmp_dir/SHASUMS256.txt")"
[[ -n $published_sha ]] || die "Node release does not publish a checksum for $NODE_ARCHIVE"
[[ $published_sha == "$NODE_SHA256" ]] || die "published Node checksum differs from the reviewed repository pin"

if [[ -x "$NODE_ROOT/bin/node" ]]; then
	[[ $("$NODE_ROOT/bin/node" --version) == "v$NODE_VERSION" ]] || die "unexpected Node installation at $NODE_ROOT"
	[[ -f $NODE_MARKER ]] || die "existing Node tree lacks the harness checksum marker: $NODE_ROOT"
	[[ $(<"$NODE_MARKER") == "$NODE_SHA256" ]] || die "existing Node tree has an unexpected checksum marker"
else
	[[ ! -e $NODE_ROOT ]] || die "refusing to overwrite unexpected path: $NODE_ROOT"
	curl --fail --silent --show-error --location "$NODE_URL" --output "$tmp_dir/$NODE_ARCHIVE"
	(
		cd "$tmp_dir"
		printf '%s  %s\n' "$NODE_SHA256" "$NODE_ARCHIVE" | sha256sum --check --strict
	)
	tar -xJf "$tmp_dir/$NODE_ARCHIVE" -C "$tmp_dir"
	printf '%s\n' "$NODE_SHA256" >"$tmp_dir/node-v${NODE_VERSION}-linux-x64/.pi-harness-node-archive.sha256"
	mv "$tmp_dir/node-v${NODE_VERSION}-linux-x64" "$NODE_ROOT"
fi

for command in node npm npx corepack; do
	install_managed_link "$NODE_ROOT/bin/$command" "$LOCAL_BIN/$command"
done
export PATH="$LOCAL_BIN:$PATH"

readonly PI_VERSION="$("$LOCAL_BIN/node" -p "JSON.parse(require('fs').readFileSync(process.argv[1])).runtime.pi" "$REPO_ROOT/pi/package-profiles/lean-default.json")"
readonly PI_ROOT="$HOME/.local/opt/pi-$PI_VERSION"
readonly PI_CLI="$PI_ROOT/node_modules/@earendil-works/pi-coding-agent/dist/cli.js"
# Refuse an accidental downgrade when an older checkout is bootstrapped.
if [[ -x "$LOCAL_BIN/pi" ]]; then
	current_pi="$("$LOCAL_BIN/pi" --version)"
	[[ $current_pi =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || die "cannot compare current Pi version"
	[[ $(printf '%s\n' "$current_pi" "$PI_VERSION" | sort -V | tail -n 1) == "$PI_VERSION" ]] ||
		die "refusing runtime downgrade from $current_pi to $PI_VERSION"
fi
# Retain old runtimes: active Pi sessions can still lazily import their files.
if [[ ! -e $PI_ROOT ]]; then
	"$LOCAL_BIN/npm" install --prefix "$PI_ROOT" --ignore-scripts --no-audit --no-fund "@earendil-works/pi-coding-agent@$PI_VERSION"
fi
[[ -f $PI_CLI ]] || die "incomplete runtime at $PI_ROOT; inspect instead of overwriting"
[[ $("$LOCAL_BIN/node" "$PI_CLI" --version) == "$PI_VERSION" ]] || die "runtime pin mismatch"
if [[ -L "$LOCAL_BIN/pi" && $(readlink "$LOCAL_BIN/pi") != "$PI_CLI" ]]; then
	old_pi="$(readlink "$LOCAL_BIN/pi")"
	case "$old_pi" in
	"$NODE_ROOT/bin/pi" | "$HOME/.local/opt/pi-"*/node_modules/@earendil-works/pi-coding-agent/dist/cli.js)
		mkdir -p "$BACKUP_DIR"
		cp -a "$LOCAL_BIN/pi" "$BACKUP_DIR/pi-link"
		rm "$LOCAL_BIN/pi"
		;;
	*) die "review unmanaged Pi link before replacement: $old_pi" ;;
	esac
fi
install_managed_link "$PI_CLI" "$LOCAL_BIN/pi"
"$LOCAL_BIN/npm" install --global --ignore-scripts "hunkdiff@$HUNK_VERSION"
install_managed_link "$NODE_ROOT/bin/hunk" "$LOCAL_BIN/hunk"
install_managed_link "$NODE_ROOT/bin/hunkdiff" "$LOCAL_BIN/hunkdiff"

node_version="$(node --version)" || die "Node validation failed"
npm_version="$(npm --version)" || die "npm validation failed"
pi_version="$(pi --version)" || die "Pi validation failed"
hunk_version="$(hunk --version)" || die "Hunk validation failed"
[[ $node_version == "v$NODE_VERSION" ]] || die "unexpected Node version after install: $node_version"
[[ $pi_version == "$PI_VERSION" ]] || die "unexpected Pi version after install: $pi_version"
[[ $hunk_version == *"$HUNK_VERSION"* ]] || die "unexpected Hunk version after install: $hunk_version"

printf '\nUbuntu homelab runtime installed.\n'
printf 'Node: %s (%s)\n' "$node_version" "$(command -v node)"
printf 'npm:  %s (%s)\n' "$npm_version" "$(command -v npm)"
printf 'Pi:   %s (%s)\n' "$pi_version" "$(command -v pi)"
printf 'Hunk: %s (%s)\n' "$hunk_version" "$(command -v hunk)"
printf '\nNext, preview the profile changes:\n'
printf '  export PATH="$HOME/.local/bin:$PATH"\n'
printf '  cd %q\n' "$REPO_ROOT"
printf '  node scripts/apply-pi-setup.mjs --check\n'
printf 'Review DRIFT and every RETIRE path before following docs/operations/shared-harness-sync.md.\n'
printf 'After publication, authenticate privately with /login in Pi.\n'
printf 'Select this environment and your project in T3 Code, then start a fresh Pi thread.\n'
if [[ -d $BACKUP_DIR ]]; then
	printf 'Backup: %s\n' "$BACKUP_DIR"
fi
