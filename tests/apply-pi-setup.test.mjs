import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
	mkdtempSync,
	mkdirSync,
	writeFileSync,
	readFileSync,
	existsSync,
	readlinkSync,
	rmSync,
	symlinkSync,
	unlinkSync,
	readdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import { inspectHostPeers, hostPeers } from "../scripts/repair-pi-host-peers.mjs";

const root = resolve(import.meta.dirname, "..");
const profile = JSON.parse(
	readFileSync(join(root, "pi/package-profiles/lean-default.json")),
);
const script = join(root, "scripts/apply-pi-setup.mjs");
const json = (path) => JSON.parse(readFileSync(path, "utf8"));
function put(path, value) {
	mkdirSync(resolve(path, ".."), { recursive: true });
	writeFileSync(
		path,
		typeof value === "string" ? value : JSON.stringify(value),
	);
}
function fixture(t, version = profile.runtime.pi) {
	const home = mkdtempSync(join(tmpdir(), "harness-apply-test-"));
	t.after(() => rmSync(home, { recursive: true, force: true }));
	const agent = join(home, ".pi/agent");
	const host = join(home, "runtime");
	const cli = join(host, "dist/cli.js");
	put(join(host, "package.json"), {
		name: "@earendil-works/pi-coding-agent",
		version,
	});
	put(
		cli,
		`#!/bin/sh\nif [ "$1" = --version ]; then echo ${version}; else echo 'unexpected installer' >&2; exit 91; fi\n`,
	);
	execFileSync("chmod", ["700", cli]);
	mkdirSync(join(home, "bin"));
	symlinkSync(cli, join(home, "bin/pi"));
	mkdirSync(join(host, "examples/extensions/plan-mode"), { recursive: true });
	for (const entry of profile.packages) {
		const [, name, pin] = /^npm:(.+)@([^@]+)$/.exec(entry.source);
		put(join(agent, "npm/node_modules", name, "package.json"), {
			name,
			version: pin,
			peerDependencies: name === "pi-lens" ? {} : hostPeers[name],
		});
	}
	const env = {
		...process.env,
		HOME: home,
		PATH: `${home}/bin:${process.env.PATH}`,
	};
	delete env.PI_CODING_AGENT_DIR;
	delete env.XDG_CONFIG_HOME;
	const run = (...args) =>
		spawnSync(process.execPath, [script, ...args], {
			env,
			encoding: "utf8",
			cwd: root,
		});
	return { home, agent, run, env };
}

test("Web Access must select the managed file before apply, drift check or native loading", t => {
	const { home, agent, env, run } = fixture(t);
	const empty = join(home, "empty");
	mkdirSync(empty);
	const launch = (args, vars) => spawnSync(process.execPath, args, { env: vars, encoding: "utf8" });
	const blocked = result => {
		assert.notEqual(result.status, 0);
		assert.match(result.stderr, /XDG_CONFIG_HOME.*PI_CODING_AGENT_DIR/);
	};
	env.XDG_CONFIG_HOME = join(home, "xdg");
	const other = [join(env.XDG_CONFIG_HOME, "pi/web-search.json"), join(home, ".pi/web-search.json")];
	for (const path of other) put(path, "leave untouched");
	env.PI_CODING_AGENT_DIR = agent;
	const installed = run();
	assert.equal(installed.status, 0, installed.stderr);
	assert.equal(run("--check").status, 0);
	delete env.PI_CODING_AGENT_DIR;
	for (const flags of [["--check"], ["--assets-only"], []]) blocked(run(...flags));
	blocked(launch([join(root, "scripts/check-pi-host-peers.mjs"), join(home, "runtime"), join(agent, "npm/node_modules"), agent], env));
	for (const path of other) assert.equal(readFileSync(path, "utf8"), "leave untouched");

	blocked(launch([script], { ...env, HOME: empty, XDG_CONFIG_HOME: join(empty, "xdg") }));
	assert.deepEqual(readdirSync(empty), []);
	delete env.XDG_CONFIG_HOME;
	env.PI_CODING_AGENT_DIR = join(home, "elsewhere");
	blocked(run("--check"));
});

test("native loader finds the same host chunks from either Pi CLI layout or the package root", t => {
	const { home, agent, env } = fixture(t);
	const pkg = join(home, "runtime");
	put(join(agent, "web-search.json"), json(join(root, "pi/agent/web-search.json")));
	put(join(pkg, "dist/bundle/cli.js"), "");
	// Stop at chunk import: this fixture tests host selection, not schema/extension loading.
	put(join(pkg, "dist/bundle/chunks/virtual-modules-test.js"), 'throw Error("reached fixture host chunks");');
	for (const input of [join(home, "bin/pi"), join(pkg, "dist/bundle/cli.js"), pkg]) {
		const result = spawnSync(process.execPath, [join(root, "scripts/check-pi-host-peers.mjs"), input, join(agent, "npm/node_modules")], { env, encoding: "utf8" });
		assert.equal(result.status, 1);
		assert.match(result.stderr, /Error: reached fixture host chunks/);
	}
});

function forwardPiThroughShim(home, env) {
	// Do not consult the developer's real npm installation or extra Pi launchers.
	env.PATH = join(home, "bin");
	unlinkSync(join(home, "bin/pi"));
	put(
		join(home, "bin/pi"),
		'#!/bin/sh\nexec "$HOME/runtime/dist/cli.js" "$@"\n',
	);
	put(
		join(home, "bin/npm"),
		'#!/bin/sh\n[ "$*" = "root -g" ] || exit 92\nprintf "%s\\n" "$HOME/global/node_modules"\n',
	);
	execFileSync("chmod", ["700", join(home, "bin/pi"), join(home, "bin/npm")]);
	const packagePath = join(
		home,
		"global/node_modules/@earendil-works/pi-coding-agent",
	);
	mkdirSync(resolve(packagePath, ".."), { recursive: true });
	symlinkSync(join(home, "runtime"), packagePath);
	return packagePath;
}

test("forwarding Pi launcher resolves the npm host; check stays read-only and apply converges", (t) => {
	const { home, agent, run, env } = fixture(t);
	forwardPiThroughShim(home, env);
	put(join(agent, "settings.json"), {
		theme: "original",
		defaultModel: "keep",
	});
	const before = readFileSync(join(agent, "settings.json"));
	const check = run("--check");
	assert.equal(check.status, 1, check.stdout + check.stderr);
	assert.match(check.stdout, /DRIFT:/);
	assert.equal(check.stderr, "");
	assert.deepEqual(readFileSync(join(agent, "settings.json")), before);
	const backups = join(home, ".config/pi_harness_setup/backups");
	assert.equal(existsSync(backups), false);
	const apply = run();
	assert.equal(apply.status, 0, apply.stdout + apply.stderr);
	assert.equal(json(join(agent, "settings.json")).defaultModel, "keep");
	const after = run("--check");
	assert.equal(after.status, 0, after.stdout + after.stderr);
	const receipts = readdirSync(backups);
	const repeat = run();
	assert.equal(repeat.status, 0, repeat.stdout + repeat.stderr);
	assert.deepEqual(readdirSync(backups), receipts);
});

test("forwarding launcher rejects missing, invalid or unavailable npm hosts before writes", (t) => {
	for (const failure of [
		"missing",
		"name",
		"version",
		"manifest",
		"npm",
		"relative",
		"empty",
		"multiline",
	]) {
		const { home, agent, run, env } = fixture(t);
		const packagePath = forwardPiThroughShim(home, env);
		put(join(agent, "settings.json"), { theme: "original" });
		if (failure === "missing") unlinkSync(packagePath);
		if (failure === "name" || failure === "version") {
			put(join(home, "runtime/package.json"), {
				name: failure === "name" ? "not-pi" : "@earendil-works/pi-coding-agent",
				version: failure === "version" ? "0.83.0" : profile.runtime.pi,
			});
		}
		if (failure === "manifest")
			put(join(home, "runtime/package.json"), "INVALID JSON");
		if (failure === "npm") put(join(home, "bin/npm"), "#!/bin/sh\nexit 93\n");
		if (failure === "relative")
			put(join(home, "bin/npm"), "#!/bin/sh\nprintf '%s\\n' relative/path\n");
		if (failure === "empty") put(join(home, "bin/npm"), "#!/bin/sh\nexit 0\n");
		if (failure === "multiline")
			put(join(home, "bin/npm"), "#!/bin/sh\nprintf '/one\\n/two\\n'\n");
		for (const args of [["--check"], []]) {
			const result = run(...args);
			assert.notEqual(result.status, 0, failure);
			assert.match(result.stderr, /npm.*Pi|npm host|Cannot parse/i, failure);
			assert.ok(!result.stderr.includes("unexpected installer"));
			assert.deepEqual(json(join(agent, "settings.json")), {
				theme: "original",
			});
			assert.equal(
				existsSync(join(home, ".config/pi_harness_setup/backups")),
				false,
			);
		}
	}
});

test("forwarding discovery accepts canonical aliases but rejects conflicting runtime roots", (t) => {
	for (const conflict of [false, true]) {
		const { home, agent, run, env } = fixture(t);
		forwardPiThroughShim(home, env);
		const extra = join(home, "extra-bin");
		mkdirSync(extra);
		let target = join(home, "runtime/dist/cli.js");
		if (conflict) {
			target = join(home, "other-runtime/dist/cli.js");
			put(target, "#!/bin/sh\nexit 94\n");
			put(join(home, "other-runtime/package.json"), {
				name: "@earendil-works/pi-coding-agent",
				version: profile.runtime.pi,
			});
		}
		symlinkSync(target, join(extra, "pi"));
		env.PATH += `:${extra}`;
		const result = run("--check");
		assert.equal(result.status, 1);
		if (conflict) assert.match(result.stderr, /Ambiguous npm Pi host/);
		else assert.match(result.stdout, /DRIFT:/);
		assert.equal(existsSync(join(agent, "settings.json")), false);
		assert.equal(
			existsSync(join(home, ".config/pi_harness_setup/backups")),
			false,
		);
	}
});

test("direct runtime discovery never consults npm or masks a mismatched host manifest", (t) => {
	for (const mismatch of [false, true]) {
		const { home, run, env } = fixture(t);
		env.PATH = join(home, "bin"); // No npm exists on this isolated PATH.
		if (mismatch)
			put(join(home, "runtime/package.json"), {
				name: "@earendil-works/pi-coding-agent",
				version: "0.83.0",
			});
		const result = run("--check");
		assert.equal(result.status, 1);
		if (mismatch)
			assert.match(result.stderr, /npm Pi host version does not match/);
		else assert.match(result.stdout, /DRIFT:/);
		assert.equal(
			existsSync(join(home, ".config/pi_harness_setup/backups")),
			false,
		);
	}
});

test("fresh installs select Astra 6.3/high, retain Kimi/medium and use native Astra and Sol metadata", (t) => {
	assert.equal(profile.runtime.pi, "1.10.0");
	const { agent, run } = fixture(t);
	const result = run();
	assert.equal(result.status, 0, result.stdout + result.stderr);
	const settings = json(join(agent, "settings.json"));
	assert.equal(settings.defaultProvider, "openai-codex");
	assert.equal(settings.defaultModel, "gpt-6.3-astra");
	assert.equal(settings.defaultThinkingLevel, "high");
	assert.equal(settings.subagents.defaultModel, "kimi-coding/k3.1-pro:medium");
	assert.deepEqual(
		json(join(agent, "models.json")),
		json(join(root, "pi/agent/models.json")),
	);
	assert.equal(
		json(join(agent, "models.json")).providers["kimi-coding"].models[0]
			.thinkingLevelMap.medium,
		"high",
	);
	for (const provider of ["openai", "openai-codex"]) {
		const definition = json(join(agent, "models.json")).providers[provider];
		for (const id of [settings.defaultModel, "gpt-6.2-sol"]) {
			assert.ok(
				!(definition?.models ?? []).some((model) => model.id === id),
				`${provider} should use native metadata for ${id}`,
			);
			assert.equal(definition?.modelOverrides?.[id], undefined);
		}
	}
	for (const [name, thinking] of Object.entries({
		scout: "medium",
		researcher: "medium",
		planner: "high",
		reviewer: "high",
		worker: "medium",
	})) {
		const content = readFileSync(join(agent, "agents", `${name}.md`), "utf8");
		assert.equal(
			content,
			readFileSync(join(root, "pi/agent/agents", `${name}.md`), "utf8"),
		);
		const frontmatter = content.split("---")[1];
		assert.match(frontmatter, new RegExp(`^name: ${name}$`, "m"));
		assert.match(frontmatter, new RegExp(`^thinking: ${thinking}$`, "m"));
		assert.doesNotMatch(frontmatter, /^model:/m);
	}
	assert.equal(run("--check").status, 0);
});

test("model publication merges by ID, preserves private config, rejects symlinks and is idempotent", (t) => {
	const { home, agent, run } = fixture(t);
	const path = join(agent, "models.json");
	const original = {
		providers: {
			private: { apiKey: "synthetic-only", models: [{ id: "local" }] },
			"openai-codex": { models: [{ id: "gpt-6.1-sol", name: "keep" }] },
			"kimi-coding": {
				apiKey: "$PRIVATE_KIMI_KEY",
				headers: { "X-Local": "synthetic" },
				models: [
					{ id: "other" },
					{
						id: "k3.1-pro",
						thinkingLevelMap: { medium: null },
						headers: { "X-Model": "keep" },
					},
				],
			},
		},
	};
	put(path, original);
	const before = readFileSync(path);
	assert.equal(run("--check").status, 1);
	assert.deepEqual(readFileSync(path), before);
	const apply = run();
	assert.equal(apply.status, 0, apply.stdout + apply.stderr);
	const after = json(path);
	assert.deepEqual(after.providers.private, original.providers.private);
	assert.deepEqual(after.providers["openai-codex"], original.providers["openai-codex"]);
	const kimi = after.providers["kimi-coding"];
	assert.equal(kimi.apiKey, "$PRIVATE_KIMI_KEY");
	assert.deepEqual(kimi.headers, original.providers["kimi-coding"].headers);
	assert.deepEqual(kimi.models[0], { id: "other" });
	assert.equal(kimi.models.length, 2);
	assert.deepEqual(kimi.models[1].headers, { "X-Model": "keep" });
	assert.equal(kimi.models[1].thinkingLevelMap.medium, "high");
	const backups = join(home, ".config/pi_harness_setup/backups");
	const names = readdirSync(backups);
	assert.deepEqual(
		readFileSync(join(backups, names[0], "files/.pi/agent/models.json")),
		before,
	);
	assert.equal(run("--check").status, 0);
	assert.equal(run().status, 0);
	assert.deepEqual(readdirSync(backups), names);
	assert.doesNotMatch(
		apply.stdout + apply.stderr,
		/synthetic-only|PRIVATE_KIMI_KEY/,
	);
	unlinkSync(path);
	const target = join(home, "private-models.json");
	put(target, original);
	symlinkSync(target, path);
	assert.match(run().stderr, /Review symlink before publication/);
	assert.deepEqual(json(target), original);
});

test("peer repair refuses unreviewed runtimes before touching extension paths", (t) => {
	for (const version of ["1.2.0", "1.4.0", "1.5.1", "1.5.3", "1.7.0", "2.0.0"]) {
		const { home } = fixture(t, version);
		assert.throws(
			() =>
				inspectHostPeers(
					join(home, "runtime"),
					join(home, "missing-modules"),
					join(home, "compat"),
				),
			/requires the reviewed Pi 1\.10\.0/,
		);
		assert.equal(existsSync(join(home, "compat")), false);
	}
});

test("Mac/Linux managed settings converge; host-local choices survive; check is read-only and repeat apply is a no-op", (t) => {
	const states = [];
	for (const theme of ["dark", "neon-sakura"]) {
		const { home, agent, run } = fixture(t);
		put(join(agent, "settings.json"), {
			theme,
			defaultProvider: "keep-my-provider",
			defaultModel: "keep-my-model",
			defaultThinkingLevel: "low",
			modelThinkingLevels: { "keep-my-provider/keep-my-model": "medium" },
			unrelated: { keep: true },
			subagents: { defaultModel: "old-model", custom: true },
			packages: ["npm:pi-open-tui", "npm:pi-btw", "npm:unrelated@1.0.0"],
			skills: [],
		});
		put(join(agent, "extensions/subagent/config.json"), {
			parallel: { concurrency: 4, other: 1 },
			custom: true,
		});
		put(join(agent, "open-tui.json"), {
			enabled: false,
			icons: { mode: "unicode" },
		});
		put(join(home, ".agents/skills/teach/local-note.txt"), "keep");
		const before = readFileSync(join(agent, "settings.json"));
		const check = run("--check");
		assert.notEqual(check.status, 0);
		assert.deepEqual(readFileSync(join(agent, "settings.json")), before);
		assert.equal(
			existsSync(join(home, ".config/pi_harness_setup/backups")),
			false,
		);
		const apply = run();
		assert.equal(apply.status, 0, apply.stdout + apply.stderr);
		const settings = json(join(agent, "settings.json"));
		assert.equal(settings.theme, "neon-sakura");
		assert.equal(settings.defaultProvider, "keep-my-provider");
		assert.equal(settings.defaultModel, "keep-my-model");
		assert.equal(settings.defaultThinkingLevel, "low");
		assert.deepEqual(settings.modelThinkingLevels, {
			"keep-my-provider/keep-my-model": "medium",
		});
		assert.deepEqual(settings.unrelated, { keep: true });
		assert.equal(settings.subagents.custom, true);
		assert.equal(
			settings.subagents.defaultModel,
			"kimi-coding/k3.1-pro:medium",
		);
		const packages = settings.packages;
		assert.ok(packages.includes("npm:unrelated@1.0.0"));
		assert.ok(!packages.some(p => (p.source ?? p).includes("pi-observability")));
		const btw = packages.find((p) => (p.source ?? p).includes("pi-btw"));
		assert.ok(btw && (!btw.skills || btw.skills.length > 0));
		assert.deepEqual(json(join(agent, "extensions/subagent/config.json")), {
			...json(join(root, "pi/agent/extensions/subagent/config.json")),
			parallel: { concurrency: 12, maxTasks: 50, other: 1 },
			custom: true,
		});
		assert.deepEqual(json(join(agent, "open-tui.json")), {
			enabled: true,
			icons: { mode: "unicode" },
		});
		assert.equal(
			readFileSync(join(home, ".agents/skills/teach/local-note.txt"), "utf8"),
			"keep",
		);
		assert.equal(existsSync(join(agent, "AGENTS.md")), true);
		for (const name of ["prove-outcome", "correct-pattern", "diagnose", "t3-orchestration"]) {
			assert.equal(settings.skills.filter(entry => entry === `+skills/${name}`).length, 1);
			assert.deepEqual(
				readFileSync(join(home, ".agents/skills", name, "SKILL.md")),
				readFileSync(join(root, "skills", name, "SKILL.md")),
			);
		}
		assert.equal(json(join(home, ".config/ponytail/config.json")).defaultMode, "lite");
		const backups = join(home, ".config/pi_harness_setup/backups");
		const backupCount = readdirSync(backups).length;
		assert.equal(run().status, 0);
		assert.equal(run("--assets-only").status, 0);
		assert.equal(readdirSync(backups).length, backupCount);
		const after = run("--check");
		assert.equal(after.status, 0, after.stdout + after.stderr);
		states.push(settings);
	}
	assert.deepEqual(states[0], states[1]);
});

test("Observability leaves discovery without reinstalling it or touching local state", t => {
	const source = "npm:pi-observability@1.3.2";
	for (const entry of [source, { source, extensions: [] }]) {
		const { agent, run } = fixture(t);
		const settings = join(agent, "settings.json");
		const state = join(agent, "observability/local.txt");
		put(settings, { packages: [entry] });
		put(state, "keep");
		const preview = run("--check");
		assert.equal(preview.status, 1);
		assert.doesNotMatch(preview.stdout, /PACKAGE .*pi-observability/);
		assert.deepEqual(json(settings).packages, [entry]);
		const applied = run();
		assert.equal(applied.status, 0, applied.stderr);
		const backup = applied.stdout.match(/Recovery: (.*)/)[1];
		assert.deepEqual(json(join(backup, "files/.pi/agent/settings.json")).packages, [entry]);
		assert.ok(!json(settings).packages.some(p => (p.source ?? p).includes("pi-observability")));
		assert.equal(readFileSync(state, "utf8"), "keep");
		assert.equal(run("--check").status, 0);
	}
});

test("retirement removes discovery, preserves edited files in backups and leaves user data alone", (t) => {
	const { home, agent, run } = fixture(t);
	const paths = [
		...["cmux", "cmux-remote", "cmux-workspace", "cmux-browser", "shared-browser"]
			.map(name => ".agents/skills/" + name + "/SKILL.md"),
		".pi/agent/extensions/cmux-session.ts",
		".pi/agent/extensions/shared-browser/index.ts",
		".pi/agent/extensions/shared-browser/transport.mjs",
	];
	for (const path of paths) put(join(home, path), "edited " + path);
	const note = join(home, ".agents/skills/cmux/private.txt");
	put(note, "untouched");
	put(join(agent, "web-search.json"), { exaApiKey: "fixture-only", provider: "auto", searchRouting: { providers: ["openai"] } });
	const drift = run("--check");
	assert.equal(drift.status, 1);
	assert.match(drift.stdout, /RETIRE/);
	for (const path of paths) assert.ok(existsSync(join(home, path)));
	const result = run();
	assert.equal(result.status, 0, result.stderr);
	assert.doesNotMatch(result.stdout, /fixture-only/);
	const backup = result.stdout.match(/Recovery: (.*)/)[1];
	for (const path of paths) {
		assert.ok(!existsSync(join(home, path)));
		assert.equal(readFileSync(join(backup, "retired", path), "utf8"), "edited " + path);
	}
	assert.equal(readFileSync(note, "utf8"), "untouched");
	assert.deepEqual(json(join(agent, "web-search.json")), {
		...json(join(root, "pi/agent/web-search.json")), exaApiKey: "fixture-only",
	});
	assert.equal(run("--check").status, 0);
	assert.match(run().stdout, /Already current/);
	put(join(home, paths[0]), "came back");
	assert.equal(run("--check").status, 1);
	assert.equal(run("--assets-only").status, 0);
	assert.equal(run("--check").status, 0);
});

test("browser extension symlink is rejected before publication", (t) => {
	const { home, agent, run } = fixture(t);
	mkdirSync(join(agent, "extensions"), { recursive: true });
	const elsewhere = join(home, "elsewhere");
	mkdirSync(elsewhere);
	symlinkSync(elsewhere, join(agent, "extensions/shared-browser"));
	const result = run();
	assert.notEqual(result.status, 0);
	assert.match(result.stderr, /Review symlink before publication/);
	assert.equal(
		existsSync(join(home, ".config/pi_harness_setup/backups")),
		false,
	);
});

test("JSON formatting and key order do not cause drift or rewrite live settings", (t) => {
	const { home, agent, run } = fixture(t);
	assert.equal(run().status, 0);
	const paths = [
		"settings.json",
		"open-tui.json",
		"extensions/subagent/config.json",
	];
	const snapshots = paths.map((path) => {
		const target = join(agent, path);
		const value = Object.fromEntries(Object.entries(json(target)).reverse());
		const bytes = JSON.stringify(value, null, "\t");
		writeFileSync(target, bytes);
		return [target, bytes];
	});
	const backups = join(home, ".config/pi_harness_setup/backups");
	const before = readdirSync(backups);
	for (const args of [["--check"], [], ["--assets-only"]]) {
		const result = run(...args);
		assert.equal(result.status, 0, result.stdout + result.stderr);
		for (const [path, bytes] of snapshots)
			assert.equal(readFileSync(path, "utf8"), bytes);
		assert.deepEqual(readdirSync(backups), before);
	}
});

test("wrong runtime, missing package and symlink destinations fail before writes", (t) => {
	for (const failure of ["runtime", "package", "symlink"]) {
		const { home, agent, run } = fixture(
			t,
			failure === "runtime" ? "0.83.0" : profile.runtime.pi,
		);
		const settings = join(agent, "settings.json");
		put(settings, { theme: "original" });
		if (failure === "package")
			rmSync(join(agent, "npm/node_modules/pi-btw"), {
				recursive: true,
				force: true,
			});
		if (failure === "symlink") {
			put(join(home, "outside.json"), { enabled: false });
			symlinkSync(join(home, "outside.json"), join(agent, "open-tui.json"));
		}
		const result = run("--assets-only");
		assert.notEqual(result.status, 0, failure);
		assert.deepEqual(json(settings), { theme: "original" });
		assert.equal(
			existsSync(join(home, ".config/pi_harness_setup/backups")),
			false,
		);
	}
});

test("default apply rejects plan-mode/bin conflicts and settings symlinks before installers or writes", (t) => {
	for (const conflict of ["plan", "bin", "settings"]) {
		const { home, agent, run } = fixture(t);
		const settings = join(agent, "settings.json");
		put(settings, { theme: "original" });
		rmSync(join(agent, "npm/node_modules/pi-btw"), { recursive: true });
		if (conflict === "plan")
			mkdirSync(join(agent, "extensions/plan-mode"), { recursive: true });
		if (conflict === "bin")
			put(join(agent, "npm/node_modules/.bin/pi-lens"), "unmanaged");
		if (conflict === "settings") {
			rmSync(settings);
			put(join(home, "do-not-read"), "INVALID JSON SENTINEL");
			symlinkSync(join(home, "do-not-read"), settings);
		}
		const result = run();
		assert.notEqual(result.status, 0);
		assert.ok(!result.stderr.includes("unexpected installer"));
		if (conflict === "settings") {
			assert.match(result.stderr, /Review symlink/);
			assert.ok(!result.stderr.includes("Cannot parse"));
		} else assert.deepEqual(json(settings), { theme: "original" });
		assert.equal(
			existsSync(join(home, ".config/pi_harness_setup/backups")),
			false,
		);
	}
});

test("check detects restored shadow libraries and stale host links even with matching package versions", (t) => {
	const { agent, run } = fixture(t);
	assert.equal(run().status, 0);
	put(join(agent, "npm/node_modules/typebox/package.json"), {
		name: "typebox",
		version: "1.0.0",
	});
	const plan = join(agent, "extensions/plan-mode");
	const originalTarget = readlinkSync(plan);
	unlinkSync(plan);
	assert.ok(
		existsSync(originalTarget),
		"unlink must preserve the bundled plan-mode directory",
	);
	symlinkSync("/not-the-selected-runtime", plan);
	const check = run("--check");
	assert.equal(check.status, 1, check.stdout + check.stderr);
	assert.match(check.stdout, /shadow: typebox/);
	assert.match(check.stdout, /plan-mode/);
	const repair = run();
	assert.equal(repair.status, 0, repair.stdout + repair.stderr);
	assert.equal(run("--check").status, 0);
});

test("installer failure keeps a full npm snapshot and original settings recovery point", (t) => {
	const { home, agent, run } = fixture(t);
	const settings = join(agent, "settings.json");
	put(settings, { theme: "before-failure" });
	rmSync(join(agent, "npm/node_modules/pi-btw"), { recursive: true });
	const result = run();
	assert.notEqual(result.status, 0);
	assert.match(result.stderr, /unexpected installer/);
	const backups = join(home, ".config/pi_harness_setup/backups");
	const backup = join(backups, readdirSync(backups)[0]);
	assert.equal(json(join(backup, "receipt.json")).status, "failed");
	assert.deepEqual(json(join(backup, "files/.pi/agent/settings.json")), {
		theme: "before-failure",
	});
	assert.ok(existsSync(join(backup, "npm/node_modules/pi-lens/package.json")));
	assert.deepEqual(json(settings), { theme: "before-failure" });
});

test("fresh install failure after one success records original absence, not a fictional snapshot", (t) => {
	const { home, agent, run } = fixture(t);
	rmSync(join(agent, "npm"), { recursive: true });
	const first = profile.packages[0].source;
	const [, name, pin] = /^npm:(.+)@([^@]+)$/.exec(first);
	const preview = run("--check");
	assert.match(preview.stdout, /PACKAGE npm:pi-web-access@/);
	assert.doesNotMatch(preview.stdout, /pi-observability/);
	put(
		join(home, "runtime/dist/cli.js"),
		`#!/bin/sh
if [ "$1" = --version ]; then echo ${profile.runtime.pi}; exit 0; fi
if [ ! -e "$HOME/installed-once" ]; then
  [ "$2" = "${first}" ] || exit 92
  mkdir -p "$HOME/.pi/agent/npm/node_modules/${name}"
  printf '%s' '{"name":"${name}","version":"${pin}"}' > "$HOME/.pi/agent/npm/node_modules/${name}/package.json"
  printf '%s' '{"packages":["${first}"]}' > "$HOME/.pi/agent/settings.json"
  touch "$HOME/installed-once"
  exit 0
fi
echo 'second native-install failure' >&2
exit 91
`,
	);
	const result = run();
	assert.notEqual(result.status, 0);
	assert.match(result.stderr, /second native-install failure/);
	const backups = join(home, ".config/pi_harness_setup/backups");
	const backup = join(backups, readdirSync(backups)[0]);
	const receipt = json(join(backup, "receipt.json"));
	assert.equal(receipt.status, "failed");
	assert.equal(receipt.npmSnapshot, false);
	assert.equal(receipt.npmOriginallyAbsent, true);
	assert.equal(
		receipt.files.find((file) => file.path === ".pi/agent/settings.json")
			.before,
		null,
	);
	assert.equal(existsSync(join(backup, "npm")), false);
	assert.equal(
		json(join(agent, "npm/node_modules", name, "package.json")).version,
		pin,
	);
});

test("Ubuntu bootstrap rejects options and does not manage terminal sessions", (t) => {
	const { home } = fixture(t);
	const script = join(root, "scripts/bootstrap-ubuntu-homelab.sh");
	assert.doesNotMatch(readFileSync(script, "utf8"), /tmux|sudo|apt-get/i);
	const result = spawnSync("/bin/bash", [script, "--unknown"], {
		env: { HOME: home, PATH: "/usr/bin:/bin" }, encoding: "utf8",
	});
	assert.equal(result.status, 1);
	assert.match(result.stderr, /usage:/);
});

test("Ubuntu bootstrap refuses a runtime downgrade", {
	skip: process.platform !== "linux",
}, (t) => {
	const bootstrap = readFileSync(
		join(root, "scripts/bootstrap-ubuntu-homelab.sh"),
		"utf8",
	);
	const guard = bootstrap
		.split("# Refuse an accidental downgrade")[1]
		.split("# Retain old runtimes:")[0];
	const body = guard.slice(guard.indexOf("\n"));
	const newer = `${Number(profile.runtime.pi.split(".")[0]) + 1}.0.0`;
	for (const version of ["1.2.0", profile.runtime.pi, newer]) {
		const { home } = fixture(t, version);
		const result = spawnSync(
			"bash",
			["-c", 'set -eu; die() { echo "$*" >&2; exit 1; };\n' + body],
			{
				encoding: "utf8",
				env: {
					...process.env,
					LOCAL_BIN: join(home, "bin"),
					PI_VERSION: profile.runtime.pi,
				},
			},
		);
		assert.equal(result.status, version === newer ? 1 : 0, result.stderr);
	}
});

test("released Subagents peer floor survives Lens repair and incompatible drift fails closed", t => {
	const { agent, run } = fixture(t);
	const manifest = join(agent, "npm/node_modules/pi-subagents/package.json");
	const raw = readFileSync(manifest);
	assert.equal(run().status, 0);
	assert.deepEqual(readFileSync(manifest), raw);
	const drift = json(manifest);
	assert.equal(drift.peerDependencies["@earendil-works/pi-ai"], ">=1.2.0");
	drift.peerDependencies["@earendil-works/pi-ai"] = "*";
	put(manifest, drift);
	assert.equal(run("--check").status, 1);
	assert.match(run().stderr, /Unexpected released peer/);
	assert.deepEqual(json(manifest), drift);
});
