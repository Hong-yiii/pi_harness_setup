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
const scratch = mkdtempSync(join(tmpdir(), "pi-native-children-"));
const home = join(scratch, "home");
const project = join(scratch, "unrelated-project");
try {
	const agent = join(home, ".pi/agent");
	cpSync(join(root, "tests/fixtures/parcel/source"), project, { recursive: true });
	const profile = JSON.parse(readFileSync(join(root, "pi/package-profiles/lean-default.json")));
	const shared = join(home, ".agents/skills");
	for (const name of profile.skills)
		cpSync(join(root, "skills", name), join(shared, name), { recursive: true });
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
	function run(prompt, children = []) {
		const path = join(project, "observed");
		writeFileSync(path, "");
		execFileSync("pi", ["--offline", "--no-session", "--provider", "fixture", "--model", "parent",
			"-e", probe, "-p", prompt], {
			cwd: project, timeout: 90000,
			env: { HOME: home, TMPDIR: scratch, PATH: process.env.PATH, PI_OFFLINE: "1", ROLES: children.join(",") },
		});
		return readFileSync(path, "utf8").trim().split("\n").map(line => JSON.parse(line));
	}

	const log = run("Run the local test cases.", roles);
	const { prompt, user } = log.shift();
	const body = name => readFileSync(join(shared, name, "SKILL.md"), "utf8").split("\n---\n")[1].trim();
	const automaticBody = body("prove-outcome");
	const manualBody = body("correct-pattern");
	assert.equal(prompt.split("<name>prove-outcome</name>").length, 2);
	assert.ok(prompt.includes(join(shared, "prove-outcome/SKILL.md")));
	assert.ok(prompt.includes("Use when a green check"));
	assert.ok(!prompt.includes("correct-pattern"));
	for (const text of [automaticBody, manualBody]) {
		const heading = text.split("\n")[0];
		assert.ok(!prompt.includes(heading));
		assert.ok(!JSON.stringify(user).includes(heading));
	}
	const [manual] = run("/skill:correct-pattern examine these incidents");
	const userText = typeof manual.user === "string" ? manual.user : manual.user.map(part => part.text).join("");
	assert.ok(userText.includes(manualBody));
	assert.ok(userText.includes("examine these incidents"));
	assert.ok(!userText.includes(automaticBody));
	console.log("PASS unrelated project: automatic metadata only, manual body and argument on explicit invocation");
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
	rmSync(scratch, { recursive: true, force: true });
}
