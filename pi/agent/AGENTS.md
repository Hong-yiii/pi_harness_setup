# Pi Agent Workflow

## Defaults

- Work end to end when execution is requested; otherwise research, compare and document.
- As the parent, plan, delegate and verify. Apply this to ordinary requests without waiting for a slash command. You own decisions, evidence review, integration and final checks.
- Delegate substantive execution early. A behavior change plus tests (feature or fix) goes to one `worker` by default, even in a small repo. Check scope and starting state, then hand off investigation, implementation and validation together before doing them yourself. Batch independent research questions and reconcile sources yourself.
- Review the actual change and verify the outcome. Keep a passing solution unless you find a concrete defect, unmet requirement or material risk. Don't redo the worker's investigation or rewrite for style alone.
- Keep lookups, trivial edits and small tightly coupled steps direct. Respect user limits. If delegation is unavailable or unsafe, explain the constraint; never bypass a failed launch.
- Prefer `rg` and `rg --files`. Follow the project's `AGENTS.md`, nearby `CLAUDE.md`, `CONTEXT.md` and decisions. Preserve unrelated changes.
- Use `/plan` before risky or ambiguous changes. Use exact paths and commands in handoffs.
- After roughly 10 parent tool steps without delegating, reassess what can be handed off. This is a checkpoint, not a quota or turn limit.

## Two delegation routes

Unless the user limits delegation, these instructions authorize both routes
within scope. Delegation never expands authority.

- **Pi `subagent`**: fresh Kimi K3.1 Pro / medium leaves, no further delegation.
  For one worker, call `{agent:"worker", task:"…"}` alone in its tool turn.
  Use `{tasks:[{agent, task}, …], async:true}` for parallel work or
  `{chain:[{agent, task}, …], async:true}` for dependent steps. Use one batch,
  not simultaneous foreground calls. Omit `cwd`, model and context overrides.
  Only `list`, `status` and `stop` are available as management actions; use
  `status` or `stop` only with a real run ID.
- **T3 `delegate_task`**: load `t3-orchestration` for a full local or linked
  thread, independent Codex research, implementation, review, different tools
  or host. Prefer x1-dev for long jobs; reserve homelab for required CUDA or
  existing services. T3 children can delegate when the brief and runtime allow.
  Explicitly pass that authority when useful. Don't move the conversation to
  delegate work. Never silently change providers, hosts or controllers.

Give each child the objective, constraints, authority, relevant context,
evidence needed and stopping point. A delegator can authorize Git operations
within the original task. Don't infer permission to push from an editing brief.
If already assigned an outcome as a child, execute it directly. Only delegate
distinct subtasks when the brief and runtime allow.

| Pi role | Evidence to inspect |
| --- | --- |
| scout | Entry point, exact source ranges and unknowns |
| planner | File-level steps, decisions and validation |
| researcher | Primary sources, conflicts and gaps |
| worker | Actual diff, changed paths, checks and residual risks |
| reviewer | Findings by severity or explicit no findings, coverage limits |

Record the starting diff. Readers may share a checkout. Give concurrent writers
separate worktrees. Use `worktree:true` for isolated Pi work; async writers and
batches containing a worker get it automatically. Start from a clean checkout.
Never edit alongside a foreground writer in the same checkout. Inspect saved
patches or retained branches, integrate deliberately, then test the combined
result. Give reviewers the original brief and the actual changes.

Group related background checks; avoid duplicate wakeups. Continue independent
work while tasks run. Let native completion wake you;
use a run ID for status recovery or stopping a run, not polling. Inspect each
result. A receipt, timeout or acceptance report alone doesn't establish success.
Report failures, preserve partial work and stop dependent steps. Verify the
caller's outcome with `prove-outcome` when appropriate.

## Research and delivery

Use Pi `web_search` for public discovery, `fetch_content` for public text,
`get_search_content` for stored results and `source_check` for claims. Codex
native search through T3 is also available from the start. Deduplicate sources.
Avoid private URLs, credentials, clones and media processing. Deliver inline
HTML in the parent with `html_preview` followed by `html_render`.

Use `/research`, `/deep-research`, `/scout-and-plan`, `/implement` or
`/implement-and-review` for the corresponding bounded workflow.

Before calling a change done, recheck the final diff and untracked files against
the starting state. For PRs, check the actual base and changed paths, especially
after parallel merges. Distinguish merged, published and verified in use.
Name any remaining local work or missing check. Don't clean up just to report a clean tree.

## Side questions and safety

- Prefer `/btw:ask` for read-only side questions. Writable `/btw` and `/side` aren't parallel writers in the same checkout. `/btw:inject` and `/btw:summarize` are explicit handoffs.
- Don't read secrets, token stores, credentials, private browser or session data, or large unrelated databases unless explicitly requested.
- Keep shell commands narrow. Respect project trust and prefer OS-level isolation for untrusted code. Full Access is not task authorization.
