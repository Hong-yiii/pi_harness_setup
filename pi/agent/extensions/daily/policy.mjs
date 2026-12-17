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

function scopeChildren(input) {
	if (input.action === "list" && only(input, ["action", "options"]) &&
		only(input.options ?? {}, ["agentScope", "capabilities"]) &&
		(input.options?.agentScope ?? "user") === "user") {
		input.options = { agentScope: "user", capabilities: true };
		return [];
	}
	if (["status", "stop"].includes(input.action) && input.id?.trim() && only(input, ["action", "id"])) return [];
	const batch = input.tasks ?? input.chain;
	const mode = ["tasks", "chain", "agent"].find(key => input[key] !== undefined);
	if (!only(input, [mode, "task", "async", "worktree", "options", "label"]) ||
		(input.label !== undefined && (typeof input.label !== "string" || !input.label.trim())) ||
		!only(input.options ?? {}, ["context", "agentScope", "timeoutMs"]) ||
		(input.options?.context ?? "fresh") !== "fresh" ||
		(input.options?.agentScope ?? "user") !== "user") return;

	// Keep the package's structured workflow grammar, not caller-selected models or directories.
	const children = [];
	for (const step of batch ?? [{ agent: input.agent, task: input.task }]) {
		if (step.parallel) {
			if (!input.chain || !only(step, ["parallel"]) || !step.parallel.length ||
				step.parallel.some(item => !only(item, ["agent", "task"]))) return;
			children.push(...step.parallel);
		} else {
			if (!only(step, input.chain ? ["agent", "task", "as"] : ["agent", "task"])) return;
			// A later sequential step may take the previous output as its entire brief.
			if (input.chain && children.length && step.task === undefined) step.task = "{previous}";
			children.push(step);
		}
	}
	if (!children.length || children.some(child => !roles.includes(child.agent) || !child.task?.trim())) return;
	input.async ??= Boolean(batch);
	input.model = `${managedModel}:${thinking}`;
	// Native isolation is per child. Never leave an asynchronous writer in the parent's checkout.
	const writes = children.some(child => child.agent === "worker");
	input.worktree = Boolean(input.worktree || (writes && (batch || input.async)));
	input.options = {
		...input.options, context: "fresh", agentScope: "user",
		// pi-subagents raises the attested floor to checked for declared writers in mixed batches.
		acceptance: children.every(child => child.agent === "worker") ? "checked" : "attested",
	};
	return children;
}

// Match the resolver's model inputs. Never pass a host model object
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

function matchesRole(contract, input, model) {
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
		contract.model === model && contract.thinking === thinking && contract.context === "fresh" &&
		!contract.diagnostics.some(d => d.code === "host_required" && !d.message.startsWith("No sessionRoot/sessionDir")) &&
		contract.inheritSkills === false && contract.inheritGlobalContext === false &&
		!skills.requested.length && tools.explicitAllowlist && !tools.fanoutAuthorized &&
		tools.disableAmbientExtensions && !tools.requiredExtensionIds.length &&
		!tools.effectiveMcpTools.length && !tools.toolExtensionPaths.length &&
		isDeepStrictEqual(tools.effectiveAllowlist, expected) &&
		isDeepStrictEqual(tools.configuredExtensions, extensions);
}

export default function daily(pi, resolveContract) {
	webPolicy(pi);
	// Provider IDs are host-local. An omitted environment means this thread's host.
	const catalogs = new Map();
	const pending = new Set();
	let warned = false;
	pi.on("session_start", () => {
		catalogs.clear();
		pending.clear();
		warned = false;
	});
	pi.on("tool_call", async ({ toolName, input, toolCallId, parentToolCallId }, ctx) => {
		// Structured batches emit this notification for each already preflighted child.
		if (toolName === "subagent_launch" && !parentToolCallId) return block("Use subagent to launch work.");
		if (toolName === "subagent") {
			const children = scopeChildren(input);
			if (!children) return block("Use managed Kimi roles with fresh context, tasks or chain, without overrides.");
			if (!children.length) return;
			try {
				const snapshot = modelSnapshot(ctx);
				if (!snapshot) return block("Cannot verify the managed Kimi model and Pi medium thinking on this host.");
				for (const child of children) {
					const result = await resolveContract({
						...snapshot,
						agent: child.agent, task: child.task, cwd: ctx.cwd,
						model: input.model, context: "fresh", agentScope: "user",
						projectTrusted: ctx.isProjectTrusted(),
						parentSessionId: ctx.sessionManager.getSessionId(),
					});
					if (!result.ok) return block(result.message);
					if (!matchesRole(result.contract, child, input.model))
						return block("Child contract drift. Check model, scope, role, project overrides, tools and skill inheritance.");
				}
			} catch {
				return block("Cannot verify the child launch contract. Check the host model registry and role settings.");
			}
			if (input.agent === "worker" && !input.worktree) {
				const message = ctx.sessionManager.getBranch().findLast(e =>
					e.type === "message" && e.message.role === "assistant")?.message;
				const calls = message?.content.filter(item => item.type === "toolCall");
				if (calls?.length !== 1 || calls[0].id !== toolCallId)
					return block("Launch the worker alone in a single tool turn. Supply the starting diff.");
			}
		}
		if (named(toolName, "orchestrator_capabilities")) {
			const { environmentId } = input;
			if (environmentId !== undefined && !environmentId?.trim())
				return block("Specify the linked environment ID or omit it for the local host.");
			catalogs.set(environmentId, { toolCallId, providers: new Map() });
		}
		if (named(toolName, "delegate_task")) {
			const { environmentId, providerInstanceId, driverKind } = input.target ?? {};
			if (!input.task?.trim() || !driverKind?.trim() || !providerInstanceId?.trim() ||
				catalogs.get(environmentId)?.providers.get(providerInstanceId) !== driverKind)
				return block("Use an explicit runnable driver and provider from orchestrator_capabilities for this environment.");
		}
	});
	pi.on("tool_execution_end", ({ toolName, toolCallId, isError, result }) => {
		if (named(toolName, "orchestrator_capabilities")) {
			// Pi finalizes calls in completion order, without the original arguments.
			const discovery = [...catalogs.values()].find(d => d.toolCallId === toolCallId);
			if (!discovery) return;
			delete discovery.toolCallId;
			const { providers, inheritedProviderInstanceId } = taskData(result);
			if (!isError && Array.isArray(providers)) {
				for (const p of providers) {
					if (p?.canRunChildTask === true &&
						(p.providerInstanceId === inheritedProviderInstanceId || p.canRunCrossProviderChildTask === true))
						discovery.providers.set(p.providerInstanceId, p.driverKind);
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
				type: "custom_message", customType: "t3-pending", display: true,
				content: "T3 work is outstanding. Follow the T3 next instruction. Leave the result pending until terminal evidence arrives.",
			}],
			continue: event.continue,
		};
	});
}
