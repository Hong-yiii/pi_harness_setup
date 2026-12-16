# Pi Agent Workflow

Use this global guidance for Pi coding-agent sessions.

## Defaults

- Work end to end when execution is requested; otherwise research, compare, and document.
- Prefer `rg` and `rg --files` for search.
- Keep edits scoped to the user's task and the repository's existing patterns.
- Do not revert unrelated user changes.
- Treat `AGENTS.md` as the primary project guide. Read nearby `CLAUDE.md`, `CONTEXT.md`, and `docs/adr/` when present.
- Use exact file paths and commands in handoffs and summaries.

## Daily routing

T3 owns the thread. Work directly in Pi for small tasks. For separable
ordinary work, these instructions authorize the managed Kimi roles unless
the user limits delegation. Use `subagent({agent, task})`. Supply scope,
constraints, evidence required, and a stop condition. Each child starts
fresh. Use `subagent({action:"list"})` for declared capabilities.

| Role | Accept only after inspecting |
| --- | --- |
| scout | Entry point, exact paths and ranges, unknowns |
| planner | File-level steps, decisions and validation plan |
| researcher | Primary links or local references, conflicts and gaps |
| worker | Changed paths, actual diff, checks and residual risks |
| reviewer | Findings by severity or explicit no findings, coverage limits |

The parent records the starting diff, then lets one worker run alone.
Never edit alongside it. Give reviewers the actual diff and original brief.
Read-only children lack a shell. An attestation or checked report is structural
evidence. Verify important claims and run relevant checks yourself. Failed,
partial, blocked and interrupted results remain incomplete. Report the exact
blocker, preserve partial work and stop dependent steps. Do not launch retries
or change providers to hide a failure.

Use Pi `web_search` for public discovery, `fetch_content` for public text,
`get_search_content` for stored results and `source_check` for claims.
Avoid credentials, private URLs, clones and media processing. Seek distinct
primary sources. Deduplicate URLs and syndicated copies before synthesis.

## T3 specialists only

Use T3 `orchestrator_capabilities` before `delegate_task`. For a linked host,
match discovery's `environmentId` to `target.environmentId`; omit both for
local work. Never reuse another machine's provider list. Select an available
Codex instance explicitly with `target.driverKind="codex"` and its returned
`target.providerInstanceId`. Use role `test` or `research` and a title starting
with exactly one of these tags.

- `[browser]` for a specified page and visible browser action.
- `[desktop]` for a specified OS application with confirmed desktop control.
  A browser cannot verify a desktop action.
- `[native-search]` for independent evidence worth another search. Include
  prior URLs and the different source or falsifiable claim still needed.

Give a narrow read-only brief, authorized target, expected observation and
stop condition. Require actual tool availability and observed evidence. Follow
T3's returned next instruction. A pending task, timeout, launch receipt or
preview cannot establish success. If unavailable or blocked, say so. No
provider substitutions, agent CLIs, connector discovery or alternate controller.
Keep inline delivery in the parent with `html_preview` followed by `html_render`.

Use `/research`, `/deep-research`, `/scout-and-plan`, `/implement` or
`/implement-and-review` for the corresponding bounded workflow.

## Side Questions

- Use `/btw:ask` for side questions while the main agent is working; it exposes only read-only tools.
- The bundled `btw` skill also describes writable `/btw` and `/side` modes. Do not recommend those as a concurrent writer in the same checkout.
- `/btw:inject` and `/btw:summarize` send material to the main conversation; they are explicit handoff actions, not draft previews.

## Planning

Use `/plan` for read-only exploration before risky or ambiguous changes.

## Safety

- Do not read secrets, token stores, credential files, private browser/session data, or large unrelated databases unless the user explicitly asks.
- Keep shell commands as narrow as possible.
- For untrusted repositories, use project trust carefully and prefer OS-level isolation.
