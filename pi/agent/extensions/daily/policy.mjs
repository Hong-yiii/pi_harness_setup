import { isDeepStrictEqual } from "node:util";
import webPolicy from "./web.js";

const roles = ["scout", "planner", "researcher", "reviewer", "worker"];
const managedModel = "kimi-coding/k3.1-pro";
const thinking = "medium";
const block = (reason) => ({ block: true, reason });
const only = (value, keys) => Object.keys(value).every(key => keys.includes(key));
const named = (tool, name) => tool === name || tool.endsWith("__" + name) || tool === "t3_code_" + name;

// Pi tools and MCP adapters can carry the same result as structured data or JSON text.
function taskData(result) {
	for (const data of [result?.structuredContent, result?.details?.structuredContent, result?.details]) {
		if (data?.providers || data?.taskId) return data;
	}
	for (const item of result?.content ?? []) {
		if (item.type !== "text") continue;
		try {
			const data = JSON.parse(item.text);
			if (data?.providers || data?.taskId) return data;
		} catch { /* Unstructured prose cannot establish availability. */ }
	}
	return {};
}

function scopeChild(input) {
	if (input.action === "list" && only(input, ["action", "options"]) &&
		only(input.options ?? {}, ["agentScope", "capabilities"]) &&
		(input.options?.agentScope ?? "user") === "user") {
		input.options = { agentScope: "user", capabilities: true };
		return;
	}
	if (!roles.includes(input.agent) || !input.task?.trim() ||
		!only(input, ["agent", "task", "async", "options"]) ||
		(input.async !== undefined && input.async !== false) ||
		!only(input.options ?? {}, ["context", "agentScope", "timeoutMs"]) ||
		(input.options?.context ?? "fresh") !== "fresh" ||
		(input.options?.agentScope ?? "user") !== "user")
		return block("Use one managed Kimi role with {agent, task}, fresh foreground context and no overrides.");
	input.async = false;
	input.model = `${managedModel}:${thinking}`;
	input.worktree = false;
	input.options = {
		...input.options, context: "fresh", agentScope: "user",
		acceptance: input.agent === "worker" ? "checked" : "attested",
	};
}

// Match the foreground resolver's model inputs. Never pass a host model object
// (it can include headers) or the registry itself across this boundary.
function modelSnapshot(ctx) {
	const { provider, id } = ctx.model ?? {};
	if (!provider || !id) return;
	const availableModels = ctx.modelRegistry.getAvailable().map(
		({ provider, id, api, reasoning, thinkingLevelMap }) => ({
			provider, id, fullId: `${provider}/${id}`, api, reasoning, thinkingLevelMap,
		}));
	const matches = availableModels.filter(model => model.fullId === managedModel);
	if (matches.length !== 1 || matches[0].reasoning !== true ||
		matches[0].thinkingLevelMap?.[thinking] === null) return;
	const providers = [...new Set(ctx.modelRegistry.getAll().map(model => model.provider))];
	return {
		availableModels, knownProviders: () => providers, parentModel: { provider, id },
		scopedModelIds: ctx.scopedModels.map(({ model }) => `${model.provider}/${model.id}`),
	};
}

function matchesRole(contract, input) {
	const { agent, tools, skills } = contract;
	const expected = ["read", "grep", "find", "ls"];
	const extensions = [];
	if (input.agent === "worker") expected.push("edit", "write", "bash");
	if (input.agent === "researcher") {
		expected.push("web_search", "fetch_content", "get_search_content", "source_check");
		extensions.push("~/.pi/agent/npm/node_modules/pi-web-access/dist/index.js",
			"~/.pi/agent/extensions/daily/web.js");
	}
	// 0.90.0 also marks unknown session paths host_required. This guard
	// checks launch authority without predicting the executor's session root.
	return agent.source === "user" && agent.name === input.agent &&
		contract.model === input.model && contract.thinking === thinking && contract.context === "fresh" &&
		!contract.diagnostics.some(d => d.code === "host_required" && !d.message.startsWith("No sessionRoot/sessionDir")) &&
		contract.inheritSkills === false && contract.inheritGlobalContext === false &&
		!skills.requested.length && tools.explicitAllowlist && !tools.fanoutAuthorized &&
		tools.disableAmbientExtensions && !tools.requiredExtensionIds.length &&
		!tools.effectiveMcpTools.length && !tools.toolExtensionPaths.length &&
		isDeepStrictEqual(tools.effectiveAllowlist, expected) &&
		isDeepStrictEqual(tools.configuredExtensions, extensions);
}

// One foreground worker per parent. Pi preflights sibling calls in source order.
export default function daily(pi, resolveContract) {
	webPolicy(pi);
	let worker;
	// Provider IDs are host-local. An omitted environment means this thread's host.
	const codex = new Map();
	const pending = new Set();
	let warned = false;
	pi.on("session_start", () => {
		worker = undefined;
		codex.clear();
		pending.clear();
		warned = false;
	});
	pi.on("tool_call", async ({ toolName, input, toolCallId }, ctx) => {
		if (worker) return block("Wait for the foreground worker before taking another action.");
		if (toolName === "subagent_launch") return block("Use one direct subagent call.");
		if (toolName === "subagent") {
			const rejected = scopeChild(input);
			if (rejected) return rejected;
			if (input.action === "list") return;
			try {
				const snapshot = modelSnapshot(ctx);
				if (!snapshot) return block("Cannot verify the managed Kimi model and Pi medium thinking on this host.");
				const result = await resolveContract({
					...snapshot,
					agent: input.agent, task: input.task, cwd: ctx.cwd,
					model: input.model, context: "fresh", agentScope: "user",
					projectTrusted: ctx.isProjectTrusted(),
					parentSessionId: ctx.sessionManager.getSessionId(),
				});
				if (!result.ok) return block(result.message);
				if (!matchesRole(result.contract, input))
					return block("Child contract drift. Check model, scope, role, project overrides, tools and skill inheritance.");
			} catch {
				return block("Cannot verify the child launch contract. Check the host model registry and role settings.");
			}
			if (input.agent === "worker") {
				const message = ctx.sessionManager.getBranch().findLast(e =>
					e.type === "message" && e.message.role === "assistant")?.message;
				const calls = message?.content.filter(item => item.type === "toolCall");
				if (calls?.length !== 1 || calls[0].id !== toolCallId)
					return block("Launch the worker alone in a single tool turn. Supply the starting diff.");
				worker = toolCallId;
			}
		}
		if (named(toolName, "orchestrator_capabilities")) {
			const { environmentId } = input;
			if (environmentId !== undefined && !environmentId?.trim())
				return block("Specify the linked environment ID or omit it for the local host.");
			codex.set(environmentId, { toolCallId, providers: new Set() });
		}
		if (named(toolName, "delegate_task")) {
			const discovery = codex.get(input.target?.environmentId);
			if (input.target?.driverKind !== "codex" || !discovery?.providers.has(input.target.providerInstanceId) ||
				!input.target.providerInstanceId?.trim() || !input.task?.trim() ||
				!/^\[(browser|desktop|native-search)\] .+/.test(input.title ?? "") ||
				!["research", "test"].includes(input.role) || input.isolation === "worktree")
				return block("Check orchestrator_capabilities for the same environment first. Use an explicit Codex specialist and the specialist brief in AGENTS.md.");
			input.task = "Read-only specialist. No code edits, new agents, alternate tools or providers. " +
				"Confirm the requested capability and target before acting. Report observed evidence or a blocker.\n" +
				input.title + "\n" + input.task;
		}
	});
	pi.on("tool_execution_end", ({ toolName, toolCallId, isError, result }) => {
		if (worker === toolCallId) worker = undefined;
		if (named(toolName, "orchestrator_capabilities")) {
			// Pi finalizes calls in completion order, without the original arguments.
			const discovery = [...codex.values()].find(d => d.toolCallId === toolCallId);
			if (!discovery) return;
			delete discovery.toolCallId;
			const providers = taskData(result).providers;
			if (!isError && Array.isArray(providers)) {
				for (const p of providers) {
					if (p?.driverKind === "codex" && p.canRunChildTask === true && p.canRunCrossProviderChildTask === true)
						discovery.providers.add(p.providerInstanceId);
				}
			}
			return;
		}
		if (!["delegate_task", "task_status", "task_cancel"].some(name => named(toolName, name)) || isError) return;
		const data = taskData(result);
		if (!data?.taskId) return;
		if (!data.hasPendingChildRuns && !data.waitTimedOut &&
			["completed", "failed", "cancelled", "interrupted"].includes(data.status))
			pending.delete(data.taskId);
		else { pending.add(data.taskId); warned = false; }
	});
	pi.on("agent_before_settle", (event) => {
		if (event.aborted || !pending.size || warned) return;
		warned = true;
		return {
			entries: [...event.entries, {
				type: "custom_message", customType: "specialist-pending", display: true,
				content: "Specialist work is outstanding. Follow the T3 next instruction. Leave the result pending until terminal evidence arrives.",
			}],
			continue: event.continue,
		};
	});
}
