import { resolveSubagentLaunchContract } from "../../npm/node_modules/pi-subagents/bundle/preflight.js";
import daily from "./policy.mjs";

export default function install(pi) {
	daily(pi, resolveSubagentLaunchContract);
}
