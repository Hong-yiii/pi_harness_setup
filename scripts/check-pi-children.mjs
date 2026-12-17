#!/usr/bin/env node
// Real Pi sessions, deterministic local provider. No inherited keys, home or user projects.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
assert.ok(process.argv[2], "Usage: check-pi-children.mjs <reviewed extension node_modules>");
const modules = resolve(process.argv[2]);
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
	const probe = join(home, "fixture.js");
	cpSync(join(root, "tests/fixtures/synthetic-provider.js"), probe);
	const roles = ["scout", "planner", "reviewer", "researcher", "worker"];
	const models = JSON.parse(readFileSync(join(agent, "models.json"))).providers["kimi-coding"].models;
	// Use the managed effort map without loading the real provider endpoint.
	const mapping = models.find(model => model.id === "k3.1-pro").thinkingLevelMap;
	rmSync(join(agent, "models.json"));
	const env = { MAPPING: JSON.stringify(mapping), HOME: home, TMPDIR: scratch, PATH: process.env.PATH, PI_OFFLINE: "1" };
	function run(prompt, children = [], { report, batch, modelId = "k3.1-pro" } = {}) {
		const dir = mkdtempSync(join(scratch, "launch-"));
		const path = join(dir, "observed");
		writeFileSync(path, "");
		execFileSync("pi", ["--offline", "--no-session", "--provider", "fixture", "--model", "parent",
			"-e", probe, "-p", prompt], {
			cwd: project, timeout: 90000,
			env: { ...env, TMPDIR: dir, OBSERVED: path, ROLES: children.join(","),
				MODEL_ID: modelId, REPORT: JSON.stringify(report), BATCH: batch },
		});
		const events = readFileSync(path, "utf8").trim().split("\n").map(line => JSON.parse(line));
		// The full acceptance ledger lives in per-child metadata, even on tool failure.
		const metadata = readdirSync(dir, { recursive: true }).filter(name => name.endsWith("_meta.json"))
			.map(name => JSON.parse(readFileSync(join(dir, name))));
		return { events, metadata, dir };
	}

	const { events: log, metadata } = run("Run the local test cases.", roles);
	assert.equal(metadata.length, roles.length);
	function userText({ user }) {
		return typeof user === "string" ? user : user.map(part => part.text).join("");
	}
	const { prompt, user } = log.shift();
	const body = name => readFileSync(join(shared, name, "SKILL.md"), "utf8").split("\n---\n")[1].trim();
	const guidance = readFileSync(join(agent, "AGENTS.md"), "utf8").trim();
	assert.match(guidance, /Delegate substantive execution early/);
	assert.ok(prompt.includes(guidance), "ordinary requests must receive the managed parent instructions");
	assert.equal(userText({ user }), "Run the local test cases.");
	for (const name of ["research", "deep-research", "scout-and-plan", "implement", "implement-and-review"]) {
		const template = readFileSync(join(agent, "prompts", `${name}.md`), "utf8").split("\n---\n")[1].trim();
		const expanded = template.replace("$@", "routing probe");
		assert.notEqual(expanded, template, name);
		assert.ok(!prompt.includes(template.split("\n\n").at(-1)), name);
		const [request] = run(`/${name} routing probe`).events;
		assert.ok(request.prompt.includes(guidance), name);
		assert.ok(userText(request).includes(expanded), name);
	}
	console.log("PASS parent guidance on ordinary requests and five explicit workflow expansions");
	const automaticBody = body("prove-outcome");
	const manualBody = body("correct-pattern");
	assert.equal(prompt.split("<name>prove-outcome</name>").length, 2);
	assert.ok(prompt.includes(join(shared, "prove-outcome/SKILL.md")));
	assert.ok(prompt.includes(join(shared, "t3-orchestration/SKILL.md")));
	assert.ok(!prompt.includes(body("t3-orchestration")));
	assert.ok(prompt.includes("Use when a green check"));
	assert.ok(!prompt.includes("correct-pattern"));
	for (const text of [automaticBody, manualBody]) {
		const heading = text.split("\n")[0];
		assert.ok(!prompt.includes(heading));
		assert.ok(!JSON.stringify(user).includes(heading));
	}
	const [manual] = run("/skill:correct-pattern examine these incidents").events;
	assert.ok(userText(manual).includes(manualBody));
	assert.ok(userText(manual).includes("examine these incidents"));
	assert.ok(!userText(manual).includes(automaticBody));
	console.log("PASS unrelated project: automatic metadata only, manual body and argument on explicit invocation");
	const local = ["read", "grep", "find", "ls"];
	for (const role of roles) {
		const child = log.shift();
		assert.equal(child.role, role);
		assert.equal(child.provider, "kimi-coding");
		assert.equal(child.model, "k3.1-pro");
		assert.equal(child.thinking, "medium");
		assert.equal(child.mapped, "high");
		assert.equal(child.skills, false);
		const tools = [...local];
		if (role === "worker") tools.push("edit", "write", "bash");
		if (role === "researcher") tools.push("web_search", "fetch_content", "get_search_content", "source_check");
		assert.deepEqual(child.tools.sort(), tools.sort());
		const ledger = metadata.find(m => m.agent === role).acceptance;
		assert.equal(ledger.explicit, true);
		assert.equal(ledger.effectiveAcceptance.level, role === "worker" ? "checked" : "attested");
		assert.equal(ledger.status, "rejected");
		assert.deepEqual(ledger.runtimeChecks.filter(check => check.status === "failed").map(check => check.id), ["attestation"]);
		const result = log.shift();
		assert.equal(result.error, true);
		assert.match(result.failure, /Acceptance rejected: Structured acceptance report not found/);
		console.log("PASS", role, child.provider + "/" + child.model, "Pi", child.thinking, "mapped", child.mapped,
			tools.join(","), "no ambient skills, premature completion rejected");
	}
	assert.equal(log.length, 0);

	const unavailable = run("Inspect the fixture.", ["scout"], { modelId: "k3-1-pro" });
	assert.equal(unavailable.events.length, 2);
	assert.equal(unavailable.metadata.length, 0);
	assert.equal(unavailable.events[1].error, true);
	assert.match(unavailable.events[1].failure, /Cannot verify the managed Kimi model/);
	console.log("PASS near-match model blocked before launch");

	const exec = (command, ...args) => execFileSync(command, args, { cwd: project, env, encoding: "utf8" });
	exec("git", "init", "-q");
	const summary = exec(process.execPath, "label.mjs", "42").trim();
	assert.equal(summary, "Parcel 42");
	const report = {
		criteriaSatisfied: [{ id: "criterion-1", status: "satisfied", evidence: summary }],
		changedFiles: [], testsAddedOrUpdated: [], residualRisks: [],
		commandsRun: [{ command: "node label.mjs 42", result: "passed", summary }],
		noStagedFiles: true,
	};
	for (const staged of [false, true]) {
		if (staged) exec("git", "add", "--", "label.txt");
		const before = exec("git", "status", "--short");
		const { events, metadata } = run("Check the label command.", ["worker"], { report });
		assert.equal(events.length, 3);
		assert.equal(events[1].role, "worker");
		assert.equal(events[2].error, staged);
		assert.equal(metadata.length, 1);
		assert.equal(metadata[0].agent, "worker");
		const ledger = metadata[0].acceptance;
		assert.equal(ledger.explicit, true);
		assert.equal(ledger.effectiveAcceptance.level, "checked");
		assert.equal(ledger.status, staged ? "rejected" : "checked");
		assert.deepEqual(ledger.childReport, report);
		const checks = ledger.runtimeChecks;
		// Both child reports claim a clean index. Only the independent host check can disagree.
		assert.equal(checks.find(c => c.id === "evidence:no-staged-files").status, "passed");
		const index = checks.find(c => c.id === "no-staged-files");
		assert.equal(index.status, staged ? "failed" : "passed");
		assert.deepEqual(checks.filter(c => c.status === "failed").map(c => c.id), staged ? ["no-staged-files"] : []);
		if (staged) assert.match(index.message, /Staged files present: A {2}label\.txt$/);
		assert.equal(exec("git", "status", "--short"), before);
		assert.equal(exec("git", "diff", "--cached", "--name-only"), staged ? "label.txt\n" : "");
		console.log("PASS worker", ledger.status, "host", index.id, index.status, index.message);
	}
	exec("git", "add", ".");
	exec("git", "-c", "user.name=Fixture", "-c", "user.email=test@example.invalid", "commit", "-qm", "fixture");
	for (const batch of ["scout", "worker"]) {
		const { events, dir, metadata } = run("Run a pair.", [batch], {
			batch, report: { ...report, manualNotes: summary },
		});
		const results = events.filter(e => !e.prompt);
		assert.ok(results.some(e => e.state === "complete"), JSON.stringify(results));
		assert.deepEqual(results.filter(e => e.overlap).map(e => e.lane).sort(), ["fixture-lane-1", "fixture-lane-2"]);
		const children = results.filter(e => e.provider);
		assert.equal(children.length, batch === "worker" ? 5 : 2);
		for (const child of children) {
			assert.equal(child.provider, "kimi-coding");
			assert.equal(child.model, "k3.1-pro");
			assert.equal(child.thinking, "medium");
			assert.equal(child.skills, false);
			assert.ok(!child.tools.includes("subagent"));
		}
		assert.deepEqual(metadata.map(m => m.agent).sort(), batch === "worker" ? ["scout", "worker", "worker"] : ["scout", "scout"]);
		for (const m of metadata) assert.equal(m.acceptance.status, m.agent === "worker" ? "checked" : "attested");
		assert.equal(exec("git", "status", "--short"), "");
		if (batch === "worker") {
			// The read-only chain step also receives a worktree and an empty patch.
			const patches = readdirSync(dir, { recursive: true })
				.filter(path => path.endsWith(".patch") && readFileSync(join(dir, path)).length);
			assert.equal(patches.length, 2);
			const changes = patches.map(path => {
				exec("git", "apply", "--check", join(dir, path));
				return readFileSync(join(dir, path), "utf8").match(/^\+(fixture-lane-[12])$/m)?.[1];
			});
			assert.deepEqual([...changes].sort(), ["fixture-lane-1", "fixture-lane-2"]);
			exec("git", "apply", join(dir, patches[0]));
			assert.equal(readFileSync(join(project, "lane.txt"), "utf8"), changes[0] + "\n");
		}
		console.log("PASS native async", batch, "pair overlapped;", batch === "worker" ? "two applicable patches, one integrated" : "clean source");
	}
} finally {
	rmSync(scratch, { recursive: true, force: true });
}
