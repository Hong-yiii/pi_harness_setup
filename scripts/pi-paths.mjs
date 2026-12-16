import { existsSync, readFileSync, realpathSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

export const piPackage = "@earendil-works/pi-coding-agent";

export function managedAgentDir() {
	const agent = join(homedir(), ".pi/agent");
	const { XDG_CONFIG_HOME, PI_CODING_AGENT_DIR } = process.env;
	// Web Access 0.48.0 follows XDG before Pi's default. Never copy a second config or override the caller.
	if ((XDG_CONFIG_HOME || PI_CODING_AGENT_DIR) && PI_CODING_AGENT_DIR !== agent)
		throw new Error('With XDG_CONFIG_HOME or a custom Pi directory, set PI_CODING_AGENT_DIR="$HOME/.pi/agent" in the intended launcher to use this managed profile.');
	return agent;
}

export function readJson(path, fallback) {
	if (!existsSync(path) && fallback !== undefined) return fallback;
	try {
		return JSON.parse(readFileSync(path, "utf8"));
	} catch (cause) {
		throw new Error(`Cannot parse ${path}`, { cause });
	}
}

// Accept either a direct CLI (including a symlink) or the npm package directory.
export function findPiHost(input) {
	if (!input) return;
	for (let path = realpathSync(input); ; path = dirname(path)) {
		if (readJson(join(path, "package.json"), {}).name === piPackage) return path;
		if (path === dirname(path)) return;
	}
}
