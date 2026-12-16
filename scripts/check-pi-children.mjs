#!/usr/bin/env node
// Real Pi sessions, deterministic local provider. No inherited keys, home or user projects.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const modules = resolve(process.argv[2] ?? "");
if (!process.argv[2]) throw Error("Usage: check-pi-children.mjs <reviewed extension node_modules>");
const home = mkdtempSync(join(tmpdir(), "pi-native-children-"));
try {
	const agent = join(home, ".pi/agent");
	cpSync(join(root, "pi/agent"), agent, { recursive: true });
	mkdirSync(join(agent, "npm"));
	symlinkSync(modules, join(agent, "npm/node_modules"));
	const settings = JSON.parse(readFileSync(join(agent, "settings.json")));
	settings.packages = ["pi-web-access", "pi-subagents"].map(name => ({
		source: join(modules, name), skills: [], prompts: [],
	}));
	writeFileSync(join(agent, "settings.json"), JSON.stringify(settings));
	const probe = join(home, "fixture.ts");
	cpSync(join(root, "tests/fixtures/synthetic-provider.ts"), probe);
	const roles = ["scout", "planner", "reviewer", "researcher", "worker"];
	execFileSync("pi", ["--offline", "--no-session", "--provider", "fixture", "--model", "parent",
		"-e", probe, "-p", "Run the local test cases."], {
		cwd: home, timeout: 90000,
		env: { HOME: home, TMPDIR: home, PATH: process.env.PATH, PI_OFFLINE: "1", ROLES: roles.join(",") },
	});
	const log = readFileSync(join(home, "observed"), "utf8").trim().split("\n").map(line => JSON.parse(line));
	const local = ["read", "grep", "find", "ls"];
	for (const role of roles) {
		const child = log.shift();
		assert.equal(child.role, role);
		assert.equal(child.skills, false);
		const tools = [...local];
		if (role === "worker") tools.push("edit", "write", "bash");
		if (role === "researcher") tools.push("web_search", "fetch_content", "get_search_content", "source_check");
		assert.deepEqual(child.tools.sort(), tools.sort());
		assert.deepEqual(log.shift(), { rejected: true }, "bare completion must fail acceptance");
		console.log("PASS", role, tools.join(","), "no ambient skills, premature completion rejected");
	}
	assert.equal(log.length, 0);
} finally {
	rmSync(home, { recursive: true, force: true });
}
