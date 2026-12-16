#!/usr/bin/env node
// Bounded Pi 1.10.0 backport and optional shared-resource check; no session/model call.
import { hostPeers } from "./repair-pi-host-peers.mjs";
import { findPiHost, managedAgentDir, readJson } from "./pi-paths.mjs";
import assert from "node:assert/strict";
import {
	mkdtempSync,
	readdirSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [hostArg, modulesArg, agentArg] = process.argv.slice(2);
if (!hostArg || !modulesArg) {
	throw new Error(
		"Usage: check-pi-host-peers.mjs <direct Pi CLI or npm package root> <extension node_modules> [agent directory]",
	);
}
const agent = managedAgentDir();
if (agentArg) assert.equal(resolve(agentArg), agent, "run under the target HOME");
assert.deepEqual(readJson(join(agent, "web-search.json")).webSearch?.allowedProviders, ["exa"]);
const profile = readJson(join(import.meta.dirname, "../pi/package-profiles/lean-default.json"));
const host = findPiHost(hostArg);
assert.ok(host && readJson(join(host, "package.json")).version === profile.runtime.pi,
	`Pass the direct Pi ${profile.runtime.pi} CLI or its reviewed npm package root (required for a forwarding launcher).`);
const modules = resolve(modulesArg);
const chunks = join(host, "dist/bundle/chunks");
const virtualFiles = readdirSync(chunks).filter((name) =>
	/^virtual-modules-.*\.js$/.test(name),
);
assert.equal(
	virtualFiles.length,
	1,
	"Review this check for the installed Pi build",
);
const { VIRTUAL_MODULES } = await import(
	pathToFileURL(join(chunks, virtualFiles[0])).href
);
const { DefaultResourceLoader, SettingsManager } =
	VIRTUAL_MODULES["@earendil-works/pi-coding-agent"];
const { validateToolArguments } = VIRTUAL_MODULES["@earendil-works/pi-ai"];
function checkToolSchema({ definition }) {
	VIRTUAL_MODULES["typebox/compile"].Compile(definition.parameters);
	// Pi uses pi-schema at execution time, not the TypeBox compiler above.
	try {
		validateToolArguments(definition, { name: definition.name, arguments: {} });
	} catch (error) {
		assert.match(error.message, /^Validation failed for tool /);
	}
}
const names = Object.keys(hostPeers);
for (const name of names) {
	const file = join(modules, name, "package.json");
	const manifest = readJson(file);
	for (const [peer, range] of Object.entries(hostPeers[name])) {
		assert.ok(
			!manifest.dependencies?.[peer],
			`${name}: ${peer} must not be a dependency`,
		);
		assert.equal(manifest.peerDependencies[peer], range);
		assert.throws(
			() => createRequire(file).resolve(peer),
			{ code: "MODULE_NOT_FOUND" },
			`${name}: native resolution must not bypass Pi's embedded modules`,
		);
	}
}
const scratch = mkdtempSync(join(tmpdir(), "pi-peer-check-"));
try {
	// This catches the tempting but incorrect fix of symlinking a physical host TUI copy.
	const probe = join(scratch, "identity.ts");
	writeFileSync(
		probe,
		`import assert from 'node:assert/strict';
import { Text } from '@earendil-works/pi-tui';
import { Text as LensText } from ${JSON.stringify(join(modules, "pi-lens/dist/clients/deps/pi-tui.js"))};
export default function () { assert.equal(LensText, Text, 'Lens/Pi TUI class identity'); }
`,
	);
	const loader = new DefaultResourceLoader({
		cwd: scratch,
		agentDir: join(scratch, "agent"),
		settingsManager: SettingsManager.inMemory({
			packages: names.map((name) => ({
				source: join(modules, name),
				skills: [],
				prompts: [],
			})),
		}),
		additionalExtensionPaths: [probe],
		noSkills: true,
		noPromptTemplates: true,
		noThemes: true,
		noContextFiles: true,
	});
	await loader.reload();
	const { extensions, errors, warnings = [] } = loader.getExtensions();
	assert.deepEqual(errors, []);
	assert.deepEqual(warnings, []);
	assert.equal(extensions.length, 4);
	const tools = extensions.flatMap((extension) => [
		...extension.tools.values(),
	]);
	const webNames = ["fetch_content", "get_search_content", "source_check", "web_search"];
	const registered = (name) => [...extensions.find(ex => ex.path.startsWith(join(modules, name) + "/")).tools.keys()].sort();
	assert.deepEqual(registered("pi-web-access"), webNames);
	assert.deepEqual(registered("pi-subagents"), ["bg_wait", "contact_supervisor", "subagent", "subagent_launch"]);
	assert.equal(registered("pi-lens").length, 14);
	for (const tool of tools) checkToolSchema(tool);
	const subagent = tools.find(
		({ definition }) => definition.name === "subagent",
	).definition;
	assert.deepEqual(
		validateToolArguments(subagent, {
			name: "subagent",
			arguments: { action: "list" },
		}),
		{ action: "list" },
	);
	assert.throws(
		() =>
			validateToolArguments(subagent, {
				name: "subagent",
				arguments: { async: "not-a-boolean" },
			}),
		/Validation failed/,
	);
	console.log(
		"PASS: no warnings/errors, 22 TypeBox + native pi-schema checks, subagent valid/invalid arguments, released peers, no shadow copies, shared TUI class",
	);
	if (agentArg) {
		const settings = readJson(join(agent, "settings.json"));
		// Check deployed filters before resolving locally; never fetch unmanaged extras.
		const packageName = (entry) =>
			(typeof entry === "string" ? entry : entry.source)
				.replace(/^npm:/, "")
				.replace(/@[^@/]+$/, "");
		for (const excluded of profile.excluded) {
			assert.ok(!settings.packages.some(item => packageName(item) === packageName(excluded)),
				`excluded package still configured: ${excluded.source}`);
		}
		for (const { surface: _surface, ...entry } of profile.packages) {
			const actual = settings.packages.filter(
				(item) => packageName(item) === packageName(entry),
			);
			assert.deepEqual(
				actual,
				[Object.keys(entry).length === 1 ? entry.source : entry],
				`deployed filters: ${entry.source}`,
			);
		}
		settings.packages = profile.packages.map(
			({ surface: _surface, ...entry }) => ({
				...entry,
				source: join(
					modules,
					entry.source.slice(4, entry.source.lastIndexOf("@")),
				),
			}),
		);
		const full = new DefaultResourceLoader({
			cwd: scratch,
			agentDir: agent,
			settingsManager: SettingsManager.inMemory(settings),
			noContextFiles: true,
		});
		await full.reload();
		const loaded = full.getExtensions();
		assert.deepEqual(loaded.errors, []);
		assert.deepEqual(loaded.warnings ?? [], []);
		const commands = loaded.extensions.flatMap((extension) => [
			...extension.commands.keys(),
		]);
		assert.ok(commands.includes("btw:ask"));
		assert.ok(commands.includes("open-tui"));
		assert.ok(!commands.includes("browser"));
		assert.ok(!loaded.extensions.some(ex => ex.tools.has("shared_browser")));
		assert.ok(loaded.extensions.some(ex => ex.path.endsWith("/daily/index.js") && ex.handlers.has("tool_call")));
		assert.ok(!commands.includes("obs"), "Observability UI must be disabled");
		const fullTools = loaded.extensions.flatMap((extension) => [
			...extension.tools.values(),
		]);
		for (const tool of fullTools) checkToolSchema(tool);
		for (const [name, args] of Object.entries({
			web_search: { query: "fixture", workflow: "none", provider: "exa" },
			source_check: { claim: "fixture", provider: "exa" },
			get_search_content: { responseId: "fixture" },
			fetch_content: { url: "https://example.org", mode: "raw" },
			subagent: { agent: "researcher", task: "read", async: false,
				model: "kimi-coding/k3.1-pro:medium", worktree: false,
				options: { context: "fresh", agentScope: "user", acceptance: "attested" } },
		})) {
			const definition = fullTools.find(tool => tool.definition.name === name).definition;
			assert.deepEqual(validateToolArguments(definition, { name, arguments: args }), args);
		}
		const search = fullTools.find(tool => tool.definition.name === "web_search").definition;
		await assert.rejects(() => search.execute("forbidden-provider", {
			query: "fixture", provider: "brave", workflow: "none",
		}, undefined, undefined, { hasUI: false }), /disabled provider/);
		for (const resources of [
			full.getSkills(),
			full.getPrompts(),
			full.getThemes(),
		])
			assert.deepEqual(resources.diagnostics, []);
		const skills = full.getSkills().skills;
		assert.ok(!skills.some(({ name }) => /^(?:cmux(?:-|$)|shared-browser$|pi-subagents$|council-mode$)/.test(name)));
		for (const name of ["teach", "correct-pattern", "prove-outcome"])
			assert.equal(skills.find(skill => skill.name === name)?.disableModelInvocation, name !== "prove-outcome", name);
		for (const name of [...profile.skills, "btw"])
			assert.equal(skills.filter((skill) => skill.name === name).length, 1, name);
		assert.deepEqual(
			full.getThemes().themes.map((theme) => theme.name),
			["neon-sakura"],
		);
		assert.ok(
			full
				.getPrompts()
				.prompts.some((prompt) => prompt.name === "deep-research"),
		);
		console.log(
			"PASS: shared profile loads, daily guard, retired browser absent, restricted search, BTW command + skill, Open TUI alone, neon-sakura, selected skills/prompts; no resource warnings",
		);
	}
} finally {
	rmSync(scratch, { recursive: true, force: true });
}
