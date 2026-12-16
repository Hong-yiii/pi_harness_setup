// Used only in check-pi-children's disposable HOME.
import { appendFileSync } from "node:fs";
import { createAssistantMessageEventStream, getCurrentSystemPrompt, getCurrentTools } from "@earendil-works/pi-ai";

export default function fixture(pi) {
	const roles = process.env.ROLES.split(",");
	const record = value => appendFileSync(process.env.OBSERVED, JSON.stringify(value) + "\n");
	let current;
	for (const provider of ["fixture", "kimi-coding"]) {
		const parent = provider === "fixture";
		const id = parent ? "parent" : process.env.MODEL_ID;
		pi.registerProvider(provider, {
			apiKey: "synthetic", api: "fixture-" + provider, baseUrl: "https://fixture.invalid",
			models: [{ id, name: id, type: "chat", reasoning: true, input: ["text"],
				thinkingLevelMap: parent ? undefined : JSON.parse(process.env.MAPPING),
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
				const call = parent && current;
				const msg = { role: "assistant", provider, api: model.api, model: model.id, content: [],
					timestamp: Date.now(), stopReason: "pending", usage: { input: 0, output: 0, cacheRead: 0,
						cacheWrite: 0, totalTokens: 0, cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 } } };
				queueMicrotask(() => {
					stream.push({ type: "start", partial: msg });
					const text = !parent && process.env.REPORT
						? ["Inspected the fixture.", "```acceptance-report", process.env.REPORT, "```"].join("\n")
						: "done";
					const block = call ? { type: "toolCall", name: "subagent", id: "test_" + current,
						arguments: { agent: current, task: "Inspect the local test fixture." } } : { type: "text", text };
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
