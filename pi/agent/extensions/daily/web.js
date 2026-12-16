// Loaded in the parent and the researcher. Package settings own provider routing.
export default function webPolicy(pi) {
	pi.on("tool_call", ({ toolName, input }) => {
		if (!["web_search", "source_check", "fetch_content"].includes(toolName)) return;
		if (input.proxy || input.auth || input.model || input.answerModel || input.prompt ||
			input.timestamp || input.frames || input.forceClone ||
			(input.mode && !["readable", "raw"].includes(input.mode)))
			return { block: true, reason: "Use public text sources without credentials, proxies or model processing." };
		if (toolName === "fetch_content") {
			const targets = [input.url, ...(input.urls ?? [])].filter(Boolean);
			for (const target of targets) {
				if (!URL.canParse(target) || !/^https?:\/\//i.test(target) ||
					new URL(target).username || new URL(target).password)
					return { block: true, reason: "Fetch public HTTP(S) URLs only." };
			}
			return;
		}
		if ((input.provider !== undefined && input.provider !== "exa") ||
			(input.workflow !== undefined && input.workflow !== "none"))
			return { block: true, reason: "Use the configured Exa search with raw results. Report unavailable evidence." };
		input.provider = "exa";
		if (toolName === "web_search") input.workflow = "none";
	});
}
