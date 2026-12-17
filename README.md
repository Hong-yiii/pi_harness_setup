<div align="center">

# Pi Harness for T3 Code

**How I run Pi, Kimi and Codex across my Mac, a Linux dev box and a GPU homelab.**

[![T3 Code](https://img.shields.io/badge/workspace-T3_Code-73ffe3?style=flat-square)](https://github.com/pingdotgg/t3code) [![Pi 1.10.0](https://img.shields.io/badge/Pi-1.10.0-ff94b9?style=flat-square)](https://github.com/earendil-works/pi) [![Kimi](https://img.shields.io/badge/Kimi-5_roles-c6acff?style=flat-square)](docs/guides/kimi.md) [![Profile](https://img.shields.io/badge/profile-lean--default-ffca8d?style=flat-square)](pi/package-profiles/lean-default.json)

![Pixel art of my setup at sunset: a Pi workstation, a phone, a homelab server and a cat on the windowsill.](docs/assets/night-shift.png)

[Subagents](#two-kinds-of-subagents) · [Computer use](#how-i-delegate-computer-use) · [Machines](#one-workspace-three-machines) · [Tools](#my-toolbox) · [Quick start](#quick-start)

</div>

**One of my favorite tests gives two agents the same file to edit at the same time.** I want two different answers and a clean working tree.

[Each worker gets its own Git worktree](#two-workers-one-file). Both can finish without touching my checkout, and I get to compare their patches before I accept either one.

That same idea shapes the rest of my setup. I decide **who does the work, where it runs and what comes back**. I keep those decisions in [this repo](pi/agent/) so I can review them like code.

## Why I use T3 Code and Pi

I used to organize my work around terminal panes. Now I start with a **thread**: the problem I'm solving, the code I'm changing and the evidence I'll need before I merge it.

- **[T3 Code](https://github.com/pingdotgg/t3code) is my workspace.** I pick a project and machine, follow the thread, review the diff and open explanations inline.
- **[Pi](https://github.com/earendil-works/pi) is my everyday coding agent.** I can read the [instructions](pi/agent/AGENTS.md), change the [tools a child gets](pi/agent/agents/) and test the [rules Pi enforces](pi/agent/extensions/daily/policy.mjs).
- **The machine determines what's actually there.** All three hosts share a [Pi profile](pi/package-profiles/lean-default.json). Each has its own files, running processes, credentials and available tools.

I can switch models inside Pi. That alone won't give Pi a browser tab or control of a Mac app. For that I need an agent running with the right **harness**: the software around the model that gives it tools and permissions.

## Two kinds of subagents

![Pi gives Kimi a bounded role on the current host. T3 launches a full Pi or Codex thread locally or on a linked host. An authorized Pi thread can run its own Kimi subagents.](docs/assets/two-kinds-of-subagents.svg)

My shortcut: **give Pi a task, give T3 a thread**. I can use both without leaving my Mac.

### Pi subagents

I use [pi-subagents](https://github.com/nicobailon/pi-subagents) for focused work on the machine running Pi. Each child starts with a brief, has a fixed set of tools and stops after its assignment. It doesn't inherit my personal skills or launch more agents.

My fresh-install defaults are GPT-6.3 Astra at high thinking effort for the parent and [Kimi K3.1 Pro](docs/guides/kimi.md) at medium for all five roles. Existing parent choices stay local.

Say I'm renaming a **Save** button in a multilingual app. Here's how I'd split that work if I needed help:

| Role | What I ask | What I expect back |
| --- | --- | --- |
| **Scout** | Where does the label come from? | The path from component to string, with file and line references. |
| **Researcher** | What changed in the library's last release? | Primary sources, disagreements and open questions. |
| **Planner** | How would you change this without breaking translations? | An ordered plan and a check for each risk. |
| **Worker** | Change the label and test the fallback. | The actual diff, commands run and results. |
| **Reviewer** | Which locale or fallback did we miss? | Findings against the original brief and diff, plus what wasn't checked. |

For independent questions I send **one parallel batch** (`tasks`, `async: true`). If the planner needs the scout's findings, I use a `chain`. The next step receives the previous answer as text. It doesn't magically inherit files from another worktree.

**Try two scouts on this repo:**

> Run two Kimi scouts in parallel. One traces how the installer removes an excluded package. The other finds the test proving unrelated packages survive. Return file and line references from each, then tell me what the test misses. No edits.

### Two workers, one file

Of the five roles, only the worker gets shell and write access. A single foreground worker can edit my checkout while I wait. For async workers or a batch containing a worker, Pi creates separate Git worktrees from a clean starting point.

![Two workers write different values to lane.txt in separate Git worktrees. Both patches apply independently. The parent selects one and checks the resulting file.](docs/assets/parallel-workers.svg)

In [the test behind PR #27](https://github.com/Hong-yiii/pi_harness_setup/blob/2b333ca/scripts/check-pi-children.mjs#L147-L180), real Pi sessions used scripted model responses. The workers overlapped. Each patch passed `git apply --check` against the original tree. The test applied **one** and read `lane.txt` back.

Both patches passed, but they proposed different contents for the same file. I still have to choose. In a [live Kimi run](docs/history/2026-12-17-live-evals.md#live-roles-and-patch-replay), the workers added **different files**. I applied both patches to a clean copy, checked the exact bytes and ran all 86 tests there.

[Plan without editing](pi/agent/prompts/scout-and-plan.md) · [Implement and review](pi/agent/prompts/implement-and-review.md) · [Worktree rules](docs/guides/pi-harness-workflow-manual.md#pi-subagents)

### Native T3 subagents

T3's `delegate_task` starts a **full child thread**. I choose the provider and the machine separately. I might ask [Codex](https://github.com/openai/codex) on my Mac for an independent review, or send a Pi thread to Linux to implement a change and run the suite there. Neither moves my main conversation.

A T3 child running Pi can launch its own Kimi subagents if I authorize that in the brief and the runtime allows it. A Kimi scout can't. That's the distinction I care about when deciding how much responsibility to hand over.

My [orchestration skill](skills/t3-orchestration/SKILL.md) tells Pi to check the destination project and available providers first. I specify the revision, allowed actions, expected result and when to stop. Permission to edit doesn't imply permission to push.

[Why I changed the delegation rules](docs/decisions/0018-t3-orchestration.md) · [T3's subagent model](https://github.com/pingdotgg/t3code/blob/v0.1.16/docs/user/subagents.md)

## How I delegate computer use

“Where does this button get its label?” is a Kimi scout question. “What does the button actually say?” is when I'd ask T3 for a **Codex thread with access to the right interface**.

The [computer-use checks](docs/history/2026-12-17-live-evals.md#computer-use) distinguish T3 browser actions from native app control. On the Mac, Codex opened Calculator's About dialog and dismissed it with Escape. The Linux servers have no graphical session; they can still run a headless browser.

### A browser tab

**Need to sign in yourself?** In the host thread's T3 **Browser** panel,
choose **Take control**, sign in, then **Release control**. Tell the agent
when it may resume. This shares a server tab, not the whole Linux desktop.
[Try the no-login handoff first](docs/guides/pi-harness-workflow-manual.md#take-over-a-server-tab).

> Ask a Codex browser specialist to open the test page in its own new incognito T3 tab. Read the primary button and build ID. Don't submit the form or change any settings. Close the test tab when done.

For **an existing tab**, ask the thread that owns it. Passing just the tab ID to a new thread didn't work in T3 0.1.16. Opening the same URL elsewhere can give you a different session, feature flag or build.

### A native Mac app

> On my Mac, ask a Codex desktop specialist to inspect the open Settings window in the native app I named. Read the primary button without clicking it. Report the app and the exact text, then stop.

This needs native desktop control. Looking at the web version would answer a different question. I keep that distinction even when the two interfaces look identical.

### A second opinion from the web

I can start a Kimi researcher with [Pi Web Access](https://github.com/nicobailon/pi-web-access) and a Codex thread with native search at the same time. I give one the release notes and ask the other to find a reproduction from an affected client. Two copies of one changelog still count as one source.

## One workspace, three machines

![Mac for interactive work, Linux dev for builds and tests, homelab for CUDA or resident services. Six directions were reachable; live tasks ran from Mac to both Linux hosts.](docs/assets/three-host-rollout.svg)

I usually start on my **Mac**. Long builds, heavy tests and parallel experiments go to **x1-dev**, my Linux development environment. During the December rollout a temporary Lightsail instance filled that role. I keep the **homelab** for CUDA or a service already running there. I check GPU availability and service load first. It's not overflow capacity.

| What I want | What I do | Where the work lives |
| --- | --- | --- |
| Work on Linux from the start | Select the Linux project in T3. | Pi and its Kimi children run there. |
| Check Linux while I edit on the Mac | Delegate the exact revision to x1-dev. | The parent and uncommitted edits stay on the Mac. |
| Finish this change on Linux | Choose **Continue on another machine**. | The thread and Git edits move to a new worktree. The source becomes read-only. |
| Check in from my phone | Open the existing thread on its original host. | Nothing moves. The phone is a client. |

### Cross-machine delegation

My first cloud check stopped because the agent landed in a different directory than I expected. T3 had created an isolated worktree in the **right project**. I verified the project and the installed release separately. On the homelab, the delegated Codex thread checked the release and ran native search.

That changed how I write a brief. A path alone is a poor identity check. Now I ask for the project, commit and starting diff:

> Keep this thread on the Mac. Start a Pi thread on x1-dev. Confirm the project, clean tree and supplied commit SHA before running anything else. Stop on a mismatch. You may run two Kimi scouts in parallel to locate the unit and integration tests. Run the tests there. Return the revision, both findings, commands and failures. No edits, commits or pushes.

**What I've verified:** [The December rollout](docs/history/2026-12-17-t3-rollout.md) confirmed six reachable links and live Codex tasks from the Mac to both Linux hosts. In a [follow-up from Linux](docs/history/2026-12-17-live-evals.md#linked-delegation), T3 reported `completed` with only the nested chain’s launch receipt. I recovered all four results separately and verified both patches together. The work passed; automatic result delivery didn't. The [Mac-origin check](docs/operations/shared-harness-sync.md#nested-delegation-check) and handing off an idle thread with its edits remain **Untested**.

I approved **Full Access** on these trusted machines. That's a personal tradeoff, not an install requirement. It allows actions as the host user without prompts. A link works in one direction and doesn't chain through another machine. Opening a project from my laptop doesn't grant my agent access to it.

[Link permissions and handoff](docs/guides/pi-harness-workflow-manual.md#delegation-between-machines) · [Open an existing checkout or find old threads](docs/guides/pi-harness-workflow-manual.md#find-existing-work)

### From my phone

![The phone reaches a T3 host over Tailscale HTTPS or T3 Connect. Separately, T3 Connect carries host activity back to the phone for notifications.](docs/assets/t3-access.svg)

I prefer **Tailscale HTTPS** for access and keep **T3 Connect** for backup and push. A private route discovered through Connect may still rely on Connect for sign-in. I pair the route directly before relying on it independently.

If my phone loses signal, the agent is still on the selected host. That machine needs to stay awake and online. Getting a notification, reopening the thread and approving a request are three separate things to test.

[Three hosts passed network and activity-publishing checks](docs/history/2026-12-16-portable-pi-acceptance.md#post-merge-observations). I sent instructions from my phone during the rollout, but didn't verify which route carried them. [Route-specific steering, fallback, push delivery and reconnect](docs/guides/mobile-access.md) remain **Untested**.

## My toolbox

### How I learn from a change

One of my favorite additions is [`/skill:teach`](skills/teach/SKILL.md). It turns a diff, a decision or an agent's answer into a visual explanation inside T3, then asks me a question I should be able to answer without the agent.

Here's a small example you can reproduce in this repo:

> `/skill:teach` Walk me through the parcel fixture. Why does the command print `Parcel 42` locally but fail for the person who receives the archive?

![The local command reads label.txt. npm pack succeeds but excludes that template, so the recipient sees ENOENT. Including both files restores Parcel 42.](docs/assets/parcel-lesson.svg)

The [command](tests/fixtures/parcel/source/label.mjs) needs a template sitting next to it. The [package manifest](tests/fixtures/parcel/source/package.json) only ships the script. `npm pack` did exactly what I told it to do.

**What would you test before shipping the fix?**

<details>
<summary>My answer and the runnable check</summary>

Unpack the archive outside the source tree and run the recipient's command there. Then include the missing template, pack again and repeat. That second run tells me whether the proposed fix actually explains the failure.

```bash
node --test tests/parcel.test.mjs
```

The [test](tests/parcel.test.mjs) works offline in temporary directories. This is why I keep [`prove-outcome`](skills/prove-outcome/SKILL.md) around: it reminds me to test what the next person receives.

</details>

### What I reach for while working

| When I need to… | What I use and why |
| --- | --- |
| Follow a call through unfamiliar code | [Pi Lens](https://www.npmjs.com/package/pi-lens) for definitions, references and diagnostics. AST search finds a code pattern even when the formatting changes. |
| Investigate a bug | [Diagnose](skills/diagnose/SKILL.md) to reproduce it, narrow it down and leave a regression check. |
| Research a decision | [Web Access with Exa](docs/operations/initialize-packages.md) for public sources. [`/deep-research`](pi/agent/prompts/deep-research.md) when I want to keep the evidence. |
| Ask a side question | [`/btw:ask`](docs/guides/side-questions.md) for a read-only tangent without sending another writer into the checkout. |
| Keep a long test run out of the conversation | [Background Tasks](https://www.npmjs.com/package/pi-background-tasks) for named commands, bounded logs and a completion notice. |
| Run two changes in parallel | [Git worktrees](docs/guides/pi-harness-workflow-manual.md#worktrees) so each writer has its own files and index. I use `piwt` when starting from a terminal. |
| Review a change myself | [`hunk diff`](docs/guides/hunk.md) for the whole patch, including untracked files, with room for inline notes. |
| Keep things small | [Ponytail](https://www.npmjs.com/package/@dietrichgebert/ponytail) on `lite` for simpler implementations. [Caveman](skills/caveman/SKILL.md) when I want shorter answers. |
| Work directly in a terminal | [Open TUI and neon-sakura](docs/operations/open-tui-local-setup.md) for the editor, footer and palette. T3 still owns my daily workspace. |

## What earns a place in my harness

I start with a problem I've hit more than once. If a prompt solves it, I keep the prompt. If a mistake would let two agents edit the same files or send a task to the wrong machine, I want a guard I can test.

For example, two machines can advertise the same provider ID. The [delegation guard](pi/agent/extensions/daily/policy.mjs) matches the provider to the machine Pi asked about. The [regression test](tests/daily.test.mjs) deliberately lets the replies arrive out of order. That's the kind of behavior I want in Git rather than in my memory.

The other half of parallel work is cleanup. In a recent audit, three relatively young worktrees were clean copies of a merged change. A much older one still had edits I couldn't find upstream. I check the branch, local changes, ignored files and active threads before removing a worktree. Age tells me where to look, not what to delete.

I keep one writer per checkout, one owner for each tool category and a way back out of every install. The [decision log](docs/decisions/README.md) records the tradeoffs. The [trial records](docs/history/README.md) keep the failures too.

<details>
<summary>Before T3 Code: my old cmux workspace</summary>

![Historical screenshot of Pi starting in cmux beside the rendered repository documentation.](docs/assets/pi-harness-workspace.png)

I kept the screenshot because it shows where this started. The [cmux runbooks](docs/operations/README.md), shared browser service and dynamic workflow template are historical. The current profile excludes `pi-observability`. [ADR 0017](docs/decisions/0017-t3-daily.md) explains the switch.

</details>

## Quick start

Start with **one machine**. You can try the Pi setup without a homelab, machine links or phone access. These commands don't install T3 Code or change your network.

For a fresh setup, use Node `>=22.19.0` and a user-writable npm prefix. For an existing install, read the [runtime migration](docs/operations/shared-harness-sync.md#runtime-migration) first. If `~/.tmux.conf` links to the [removed template](https://github.com/Hong-yiii/pi_harness_setup/blob/e45e28b/terminal/tmux/tmux.conf), save a standalone copy before updating that checkout.

```bash
git clone https://github.com/Hong-yiii/pi_harness_setup.git
cd pi_harness_setup
npm install -g --ignore-scripts @earendil-works/pi-coding-agent@1.10.0
node scripts/apply-pi-setup.mjs --check
```

> [!CAUTION]
> The last command previews changes. Exit 1 with `DRIFT:` is expected before first publication; an exception isn't. Review every `RETIRE` path. Applying moves matching files out of discovery even if you edited them yourself.

Follow [validate and apply](docs/operations/shared-harness-sync.md#validate-and-apply), then start a fresh Pi thread in T3 and try the [first project walkthrough](docs/getting-started/first-real-project.md). Repeat on each host. Pulling Git doesn't publish the harness. Keep credentials, browser profiles and sessions local.

[Mac setup](docs/getting-started/bootstrap.md) · [Ubuntu x86_64](docs/operations/ubuntu-homelab-setup.md) · [Kimi setup](docs/guides/kimi.md) · [Mobile setup](docs/guides/mobile-access.md) · [All docs](docs/README.md)

### Inside the repo

[Package pins](pi/package-profiles/lean-default.json) · [Pi agents, prompts and extensions](pi/agent/) · [Shared skills](skills/) · [Setup and recovery scripts](scripts/) · [Terminal helpers](terminal/) · [Explicit automation](automation/)

For changes to the harness, start with [the mental model](CONTEXT.md) and [current plan](docs/current-plan.md). Coding agents should read [AGENTS.md](AGENTS.md) first.
