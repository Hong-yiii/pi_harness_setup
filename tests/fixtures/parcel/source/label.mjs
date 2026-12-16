import { readFileSync } from "node:fs";

const template = readFileSync(new URL("./label.txt", import.meta.url), "utf8");
process.stdout.write(template.replace("{id}", process.argv[2]));
