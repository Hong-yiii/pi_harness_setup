// Used only in check-pi-children's disposable HOME.
import { appendFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { createAssistantMessageEventStream, getCurrentSystemPrompt, getCurrentTools } from "@earendil-works/pi-ai";

function parseFixture(text, source) {
	try {
		return JSON.parse(text);
	} catch (cause) {
		throw new Error(`Invalid fixture JSON: ${source}`, { cause });
	}
}

export default function fixture(pi) {
	const roles = process.env.ROLES.split(",");
	const record = value => appendFileSync(process.env.OBSERVED, JSON.stringify(value) + "\n");
	let current;
	const batch = process.env.BATCH;
	let started = 0;
	// Keep the print-mode fixture alive until the native async workflow has settled.
	if (batch) pi.on("tool_result", async event => {
		if (event.toolName !== "subagent" || event.isError) return;
		const status = join(event.details.asyncDir, "status.json");
		for (let i = 0; i < 600; i++) {
			const { state, error } = parseFixture(readFileSync(status, "utf8"), status);
			if (["complete", "failed", "stopped"].includes(state)) {
				record({ state, error, started });
				return;
			}
			await delay(50);
		}
		record({ state: "timeout", started });
	});
	for (const provider of ["fixture", "kimi-coding"]) {
		const parent = provider === "fixture";
		const id = parent ? "parent" : process.env.MODEL_ID;
		pi.registerProvider(provider, {
			apiKey: "synthetic", api: "fixture-" + provider, baseUrl: "https://fixture.invalid",
			models: [{ id, name: id, type: "chat", reasoning: true, input: ["text"],
				thinkingLevelMap: parent ? undefined : parseFixture(process.env.MAPPING, "MAPPING"),
				cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 }, contextWindow: 128000, maxTokens: 8192 }],
			streamSimple(model, context, options) {
				const stream = createAssistantMessageEventStream();
				if (parent) {
					if (current === undefined) {
						const user = context.messages.find(message => message.role === "user");
						record({ prompt: getCurrentSystemPrompt(context.messages), user: user.content });
					} else {
						// A blocked call skips tool_result. Observe the reply Pi gives the parent in either case.
						const reply = context.messages.findLast(message =>
							message.role === "toolResult" && message.toolCallId === "test_" + current);
						record({ error: reply.isError, failure: reply.isError ? reply.content[0].text : undefined });
					}
					current = roles.shift();
				}
				else record({ role: current, provider: model.provider, model: model.id, thinking: options.reasoning,
					mapped: model.thinkingLevelMap?.[options.reasoning], tools: getCurrentTools(context.messages).map(t => t.name),
					skills: getCurrentSystemPrompt(context.messages).includes("available_skills") });
				const lane = !parent && batch && JSON.stringify(context.messages).match(/fixture-lane-[12]/)?.[0];
				const write = lane && batch === "worker" && !context.messages.some(m => m.role === "toolResult");
				const call = (parent && current) || write;
				const msg = { role: "assistant", provider, api: model.api, model: model.id, content: [],
					timestamp: Date.now(), stopReason: "pending", usage: { input: 0, output: 0, cacheRead: 0,
						cacheWrite: 0, totalTokens: 0, cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 } } };
				queueMicrotask(async () => {
					if (lane && (write || batch !== "worker")) {
						// Neither request can finish until both have started.
						started++;
						for (let i = 0; started < 2 && i < 200; i++) await delay(25);
						record({ lane, overlap: started === 2 });
					}
					stream.push({ type: "start", partial: msg });
					const report = !parent && process.env.REPORT && parseFixture(process.env.REPORT, "REPORT");
					if (report && lane && batch === "worker") report.changedFiles = ["lane.txt"];
					const text = report
						? ["Inspected the fixture.", "```acceptance-report", JSON.stringify(report), "```"].join("\n")
						: "done";
					let block = { type: "text", text };
					if (write) {
						block = { type: "toolCall", name: "write", id: lane, arguments: { path: "lane.txt", content: lane + "\n" } };
					} else if (call) {
						const tasks = [1, 2].map(i => ({ agent: batch, task: `Inspect fixture-lane-${i}.` }));
						let args = { agent: current, task: "Inspect the local test fixture." };
						if (batch === "scout") args = { async: true, tasks };
						if (batch === "worker") args = { async: true, chain: [{ agent: "scout", task: "Inspect fixture" }, { parallel: tasks }] };
						if (batch) args.label = "Check fixture lanes";
						block = { type: "toolCall", name: "subagent", id: "test_" + current, arguments: args };
					}
					msg.content.push(block);
					stream.push({ type: call ? "toolcall_start" : "text_start", contentIndex: 0, partial: msg });
					stream.push({ type: call ? "toolcall_end" : "text_end", contentIndex: 0, partial: msg, toolCall: block, content: block.text });
					msg.stopReason = call ? "toolUse" : "stop";
					stream.push({ type: "done", reason: msg.stopReason, message: msg });
					stream.end();
				});
				return stream;
			},
		});
	}
}
