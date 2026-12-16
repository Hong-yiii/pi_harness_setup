import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import test from "node:test";
import daily from "../pi/agent/extensions/daily/policy.mjs";

const root = resolve(import.meta.dirname, "..");
const read = path => readFileSync(join(root, path), "utf8");
const json = path => JSON.parse(read(path));
const model = "kimi-coding/k3.1-pro:medium";
const local = ["read", "grep", "find", "ls"];
const web = ["web_search", "fetch_content", "get_search_content", "source_check"];
const writers = ["edit", "write", "bash"];

const kimi = { provider: "kimi-coding", id: "k3.1-pro", api: "anthropic-messages",
	reasoning: true, thinkingLevelMap: { medium: "high" } };
const parent = { provider: "fixture", id: "parent", headers: { authorization: "private" } };

function fixture(change = () => {}, available = [kimi]) {
	const handlers = {};
	daily({ on(name, handler) { (handlers[name] ??= []).push(handler); } }, async input => {
		const contract = {
			agent: { name: input.agent, source: "user" }, model, thinking: "medium", context: "fresh",
			diagnostics: [{ code: "host_required", message: "No sessionRoot/sessionDir was supplied; exact child session paths require the Pi host session-root policy." }],
			inheritSkills: false, inheritGlobalContext: false, skills: { requested: [] },
			tools: {
				explicitAllowlist: true, fanoutAuthorized: false, disableAmbientExtensions: true,
				requiredExtensionIds: [], effectiveMcpTools: [], toolExtensionPaths: [],
				effectiveAllowlist: [...local, ...(input.agent === "worker" ? writers : input.agent === "researcher" ? web : [])],
				configuredExtensions: input.agent === "researcher" ?
					["~/.pi/agent/npm/node_modules/pi-web-access/dist/index.js", "~/.pi/agent/extensions/daily/web.js"] : [],
			},
		};
		change(contract, input);
		return { ok: true, contract };
	});
	async function emit(name, event, ctx) {
		for (const handler of handlers[name]) {
			const result = await handler(event, ctx);
			if (result) return result;
		}
	}
	function call(toolName, input, ids = ["a"]) {
		return emit("tool_call", { toolName, input, toolCallId: ids[0] }, {
			cwd: root, isProjectTrusted: () => false,
			model: parent, scopedModels: [{ model: parent }, { model: kimi }],
			modelRegistry: {
				getAvailable: () => available,
				getAll: () => [parent, kimi, { provider: "signed-out" }],
			},
			sessionManager: {
				getSessionId: () => "fixture",
				getBranch: () => [{ type: "message", message: { role: "assistant",
					content: ids.map(id => ({ type: "toolCall", id })) } }],
			},
		});
	}
	const end = (toolName, data = {}, isError = false, toolCallId = "a") => emit("tool_execution_end",
		{ toolName, toolCallId, result: { structuredContent: data }, isError });
	return { call, end, settle: () => emit("agent_before_settle", { entries: [] }) };
}

test("preflight takes fresh registry and scope metadata without passing credentials", async () => {
	let snapshot;
	const available = [{ ...kimi, headers: parent.headers, apiKey: "private", baseUrl: "private" }];
	const { call } = fixture((_, input) => { snapshot = input; }, available);
	const launch = () => call("subagent", { agent: "scout", task: "read" });
	assert.equal(await launch(), undefined);
	assert.deepEqual(snapshot.parentModel, { provider: "fixture", id: "parent" });
	assert.deepEqual(snapshot.availableModels, [{ ...kimi, fullId: "kimi-coding/k3.1-pro" }]);
	assert.deepEqual(snapshot.scopedModelIds, ["fixture/parent", "kimi-coding/k3.1-pro"]);
	assert.deepEqual(snapshot.knownProviders(), ["fixture", "kimi-coding", "signed-out"]);
	available.pop();
	assert.ok((await launch()).block);
	assert.equal(await call("subagent", { action: "list" }), undefined);
	assert.equal(await call("read", { path: "README.md" }), undefined);
});

test("an echoed request cannot prove provider availability, Pi thinking or a complete model snapshot", async () => {
	const launch = f => f.call("subagent", { agent: "reviewer", task: "read" });
	for (const patch of [
		{ id: "k3-1-pro" }, { provider: "other" }, { reasoning: false }, { thinkingLevelMap: { medium: null } },
	]) assert.ok((await launch(fixture(undefined, [{ ...kimi, ...patch }]))).block);
	for (const change of [
		c => c.thinking = "high",
		c => c.diagnostics.push({ code: "host_required", message: "No availableModels snapshot was supplied" }),
	]) assert.ok((await launch(fixture(change))).block);
});

test("ordinary calls are fresh foreground Kimi with explicit acceptance", async () => {
	for (const agent of ["scout", "planner", "reviewer", "researcher", "worker"]) {
		const input = { agent, task: "inspect" };
		assert.equal(await fixture().call("subagent", input), undefined);
		assert.deepEqual(input.options, { context: "fresh", agentScope: "user",
			acceptance: agent === "worker" ? "checked" : "attested" });
		assert.equal(input.async, false);
		assert.equal(input.model, model);
		assert.equal(input.worktree, false);
	}
});

test("reject old defaults, alternate agents, indirect launches and overrides", async () => {
	const { call } = fixture();
	for (const patch of [
		{ agent: "delegate" }, { agent: "codex-exec" }, { model: "inherit" },
		{ task: " " }, { action: "resume" }, { async: true }, { workflow: true },
		{ chain: [] }, { tasks: [] }, { worktree: true }, { cwd: "/tmp" },
		{ options: { extensionBindings: {} } }, { options: { agentScope: "both" } },
		{ options: { context: "fork" } }, { options: { skill: "teach" } },
		{ options: { acceptance: false } }, { options: { gate: "true" } },
	]) assert.ok((await call("subagent", { agent: "scout", task: "inspect", ...patch }))?.block);
	assert.ok((await call("subagent_launch", {})).block);
	for (const change of [
		c => c.tools.effectiveAllowlist.push("bash"), c => c.tools.configuredExtensions.push("extra"),
		c => c.inheritSkills = true, c => c.skills.requested.push("extra"), c => c.model = "other",
		c => c.tools.fanoutAuthorized = true, c => c.agent.source = "project",
	]) assert.ok((await fixture(change).call("subagent", { agent: "scout", task: "read" })).block);
});

test("worker requires the entire tool turn and releases ownership on failure", async () => {
	const { call, end } = fixture();
	const job = () => ({ agent: "worker", task: "edit" });
	assert.ok((await call("subagent", job(), ["b", "a"])).block);
	assert.equal(await call("subagent", job()), undefined);
	assert.ok((await call("write", {})).block);
	assert.ok((await call("subagent", job())).block);
	await end("subagent", {}, true);
	assert.equal(await call("write", {}), undefined);
});

test("specialists require explicit target and purpose, pending work cannot disappear on timeout", async () => {
	const { call, end, settle } = fixture();
	const specialist = { role: "test", title: "[desktop] Inspect menu", task: "Observe only",
		target: { providerInstanceId: "selected", driverKind: "codex" } };
	assert.ok((await call("delegate_task", specialist)).block);
	await call("orchestrator_capabilities", {});
	await end("orchestrator_capabilities", { providers: [
		{ driverKind: "codex", providerInstanceId: "selected", canRunChildTask: true, canRunCrossProviderChildTask: true },
		{ driverKind: "codex", providerInstanceId: "blocked", canRunChildTask: false, canRunCrossProviderChildTask: false },
	] });
	for (const patch of [{ title: "code review" }, { role: "implementation" }, { target: {} },
		{ target: { driverKind: "codex" } }, { target: { driverKind: "codex", providerInstanceId: "blocked" } }, { isolation: "worktree" }])
		assert.ok((await call("delegate_task", { ...specialist, ...patch })).block);
	assert.equal(await call("mcp__t3_code__delegate_task", specialist), undefined);
	assert.match(specialist.task, /Confirm the requested capability/);
	await end("delegate_task", { taskId: "t", status: "running" });
	await end("task_status", { taskId: "t", status: "completed", hasPendingChildRuns: true });
	assert.match((await settle()).entries.at(-1).content, /outstanding/);
	await end("task_status", { taskId: "t", waitTimedOut: true });
	assert.ok(await settle());
	await end("task_status", { taskId: "t", status: "completed" });
	assert.equal(await settle(), undefined);
});

test("Codex discovery is scoped to the requested environment and latest matching call", async () => {
	const { call, end } = fixture();
	const caps = "mcp__t3-code__orchestrator_capabilities";
	const providers = [{ driverKind: "codex", providerInstanceId: "same", canRunChildTask: true, canRunCrossProviderChildTask: true }];
	const launch = environmentId => call("delegate_task", {
		role: "test", title: "[browser] Check title", task: "Observe only",
		target: { driverKind: "codex", providerInstanceId: "same", environmentId },
	});
	await call(caps, { environmentId: "A" }, ["one"]);
	await call(caps, { environmentId: "B" }, ["two"]);
	await end(caps, { providers }, false, "two");
	assert.equal(await launch("B"), undefined);
	assert.ok((await launch("A")).block);
	assert.ok((await launch()).block);
	await call(caps, { environmentId: "A" }, ["refresh"]);
	await end(caps, { providers }, true, "refresh");
	await end(caps, { providers }, false, "one");
	assert.ok((await launch("A")).block);
	assert.equal(await launch("B"), undefined);
	await call(caps, { environmentId: "B" });
	assert.ok((await launch("B")).block);
	await end(caps, {}, true);
	assert.ok((await launch("B")).block);
});

test("no search fanout, credentialed fetch or summary workflow", async () => {
	const { call } = fixture();
	const query = { query: "public fixture" };
	assert.equal(await call("web_search", query), undefined);
	assert.equal(query.provider, "exa");
	assert.equal(query.workflow, "none");
	for (const provider of ["all", "auto", "exa,openai", "openai"])
		assert.ok((await call("source_check", { provider })).block);
	assert.ok((await call("web_search", { workflow: "auto-summary" })).block);
	for (const input of [{ url: "/private" }, { auth: "saved" }, { mode: "answer" }, { urls: ["file:///etc"] }])
		assert.ok((await call("fetch_content", input)).block);
});

test("published resources cannot revive old owners or package workflows", () => {
	const profile = json("pi/package-profiles/lean-default.json");
	const settings = json("pi/agent/settings.json");
	assert.deepEqual(settings.skills, ["!skills/**", ...profile.skills.map(name => "+skills/" + name)]);
	assert.equal(settings.subagents.disableBuiltins, true);
	assert.deepEqual(settings.subagents.modelScope.allow, ["kimi-coding/k3.1-pro"]);
	const config = json("pi/agent/extensions/subagent/config.json");
	assert.equal(config.autoResume, false);
	assert.equal(config.asyncByDefault, false);
	assert.equal(config.scheduledRuns.enabled, false);
	assert.ok(config.disabledFeatures.includes("workflow-scripts"));
	const search = json("pi/agent/web-search.json");
	assert.deepEqual(search.webSearch.allowedProviders, ["exa"]);
	assert.deepEqual(search.fetchRouting.providers, ["http"]);
	assert.equal(search.allowBrowserCookies, false);
	assert.equal(search.toolActivation, "eager");
	const paths = ["pi/agent/AGENTS.md", "skills/teach/references/artifact-delivery.md",
		...profile.skills.map(name => "skills/" + name + "/SKILL.md"),
		...readdirSync(join(root, "pi/agent/prompts")).map(name => "pi/agent/prompts/" + name)];
	for (const path of paths)
		assert.doesNotMatch(read(path), /cmux|shared[_-]browser|context7|http\.server|localhost:\d/i, path);
	for (const path of ["skills/teach/SKILL.md", "pi/agent/prompts/deep-research.md"])
		assert.match(read(path), /html_preview[\s\S]*html_render/);
});
