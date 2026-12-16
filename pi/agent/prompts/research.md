---
description: Answer a bounded question with local or public-web evidence and explicit uncertainties
argument-hint: "<question>"
---
Question: $@

Use a fresh Kimi `researcher` through `subagent`, Codex native search via `t3-orchestration`, or both from the start. Divide independent questions and inspect the cited sources. Pass the question plus relevant context, source or network restrictions, and explicit stop conditions from this conversation. Say what decision the research should inform when known; do not invent requirements or a fixed research procedure.

Return a compact answer with supporting sources and uncertainties. Preserve the distinction between verified facts and recommendations, including unanswered parts or a stop reason. Do not silently fill evidence gaps in the child's result.
