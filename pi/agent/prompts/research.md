---
description: Answer a bounded question with local or public-web evidence and explicit uncertainties
argument-hint: "<question>"
---
Question: $@

Use a fresh Kimi `researcher` through `subagent`. Inspect the cited sources. Only use T3 Codex native search for a distinct evidence gap, with prior URLs and a separate question. Pass the question plus relevant context, source or network restrictions, and explicit stop conditions from this conversation. Say what decision the research should inform when known; do not invent requirements or a fixed research procedure.

Return a compact answer with supporting sources and uncertainties. Preserve the distinction between verified facts and recommendations, including unanswered parts or a stop reason. Do not silently fill evidence gaps in the child's result.
