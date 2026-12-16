import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("a successful pack can ship a broken label command", (t) => {
	const scratch = mkdtempSync(join(tmpdir(), "parcel-reader-"));
	t.after(() => rmSync(scratch, { recursive: true, force: true }));
	const source = join(scratch, "source");
	cpSync(join(import.meta.dirname, "fixtures/parcel/source"), source, { recursive: true });
	const env = { HOME: scratch, TMPDIR: scratch, PATH: process.env.PATH };
	const print = cwd => spawnSync(process.execPath, ["label.mjs", "42"], { cwd, env, encoding: "utf8" });
	const expected = "Parcel 42\n";
	assert.equal(print(source).stdout, expected);

	function recipient(name) {
		const cwd = join(scratch, name);
		mkdirSync(cwd);
		const [archive] = JSON.parse(execFileSync("npm",
			["pack", "--offline", "--ignore-scripts", "--json", "--pack-destination", cwd],
			{ cwd: source, env, encoding: "utf8" }));
		execFileSync("tar", ["-xzf", archive.filename], { cwd, env });
		return print(join(cwd, "package"));
	}

	const missing = recipient("original");
	assert.equal(missing.status, 1);
	assert.match(missing.stderr, /ENOENT.*label\.txt/);
	const path = join(source, "package.json");
	const manifest = JSON.parse(readFileSync(path, "utf8"));
	manifest.files.push("label.txt");
	writeFileSync(path, JSON.stringify(manifest));
	const complete = recipient("control");
	assert.equal(complete.status, 0, complete.stderr);
	assert.equal(complete.stdout, expected);
});
