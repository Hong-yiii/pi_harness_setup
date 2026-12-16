// Used only in check-pi-children's disposable HOME.
import { appendFileSync } from "node:fs";
import { createAssistantMessageEventStream, getCurrentSystemPrompt, getCurrentTools } from "@earendil-works/pi-ai";

export default function fixture(pi) {
	const roles = process.env.ROLES.split(",");
	const record = value => appendFileSync("observed", JSON.stringify(value) + "\n");
	let current;
	pi.on("tool_result", event => {
		if (event.toolName === "subagent")
			record({ rejected: event.isError && /Acceptance rejected: Structured acceptance report not found/.test(JSON.stringify(event.content)) });
	});
	for (const provider of ["fixture", "kimi-coding"]) {
		const parent = provider === "fixture";
		const id = parent ? "parent" : "k3.1-pro";
		pi.registerProvider(provider, {
			apiKey: "synthetic", api: "fixture-" + provider, baseUrl: "https://fixture.invalid",
			models: [{ id, name: id, type: "chat", reasoning: true, input: ["text"],
				cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 }, contextWindow: 128000, maxTokens: 8192 }],
			streamSimple(model, context) {
				const stream = createAssistantMessageEventStream();
				if (parent) {
					if (current === undefined) {
						const user = context.messages.find(message => message.role === "user");
						record({ prompt: getCurrentSystemPrompt(context.messages), user: user.content });
					}
					current = roles.shift();
				}
				else record({ role: current, tools: getCurrentTools(context.messages).map(t => t.name),
					skills: getCurrentSystemPrompt(context.messages).includes("available_skills") });
				const call = parent && current;
				const msg = { role: "assistant", provider, api: model.api, model: model.id, content: [],
					timestamp: Date.now(), stopReason: "pending", usage: { input: 0, output: 0, cacheRead: 0,
						cacheWrite: 0, totalTokens: 0, cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 } } };
				queueMicrotask(() => {
					stream.push({ type: "start", partial: msg });
					const block = call ? { type: "toolCall", name: "subagent", id: "test_" + current,
						arguments: { agent: current, task: "Inspect the local test fixture." } } : { type: "text", text: "done" };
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
