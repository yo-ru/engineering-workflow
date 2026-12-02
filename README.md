<h1 align="center"><img src="docs/assets/wordmark.svg" width="560" alt="Engineering Workflow"></h1>

<p align="center">
Codex · Claude Code · OpenCode · <a href="https://github.com/vercel-labs/skills/blob/main/docs/agents.md">Other Clients</a>
</p>
<br><br>

<p align="center">
  <a href="#install"><img src="docs/assets/install.svg" width="152" alt="Install Toolkit"></a>
  &nbsp;
  <a href="docs/skills.md"><img src="docs/assets/browse.svg" width="152" alt="Browse Skills"></a>
</p>

<p align="center">
  <a href="https://agentskills.io"><img src="https://img.shields.io/badge/Format-Agent_Skills-404040?style=flat-square" alt="Format: Agent Skills"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-404040?style=flat-square" alt="License: MIT"></a>
</p>
<br><br>

Engineering Workflow helps you build software with a coding agent. Describe what you have in mind. The agent checks what already exists and asks about choices that affect the people using it. Your answers shape how it designs the system, writes the code, and tests the result. When work spans several days, it records what you decided and why, so you can pick up where you left off.

## Install

Paste this into your coding agent:

```text
Help me set up Engineering Workflow: https://github.com/yo-ru/engineering-workflow
Read docs/setup.md. Show me how it would work on my project, then ask whether to try it in this chat, install it for this project, or install it globally. Install and verify what I choose.
```

Prefer the terminal? See [CLI Commands](docs/setup.md#cli-commands).

During agent-led installation, you can save preferences such as “use GitHub Issues and Actions; leave merges to me.” The agent previews the instruction-file edit first.

## How Work Moves

```mermaid
flowchart LR
    A[Rough idea] --> B[Discover and align]
    B --> C[Design]
    C -->|Small change| F[Implement and test]
    C -->|Multi-session work| D[Spec and tickets]
    D --> F
    E[Bug report] --> R[Reproduce and diagnose]
    R --> F
    F --> G[Review behavior and code]
    G -->|Work remains| F
    G -->|Checks pass and scope is complete| H[Deliver]
```

## Inside a Session

You open your agent in an empty project folder. There’s no code or stack yet.

**You:** “I run a few multiplayer game servers. I want a website where moderators can look up players, see their history, and issue bans.”

| Stage | What the conversation sounds like |
|---|---|
| Discover | **Agent:** “I’m using `grilling`. If a moderator bans a player on the ranked server, can that player still join the casual server?” |
| Align | **You:** “Yes. Moderators handle their own servers. Only admins can ban someone everywhere. Keep the reason on the player’s record after a ban expires.” |
| Design | **Agent:** “I’d use Django and Postgres. Staff get a web dashboard; game servers get an API to check players when they join. Bans use the player’s account ID so changing a display name won’t erase their history.” |
| Plan | **Agent:** “First, let a moderator find a player and issue a one-hour ranked ban. Test it from both servers. Then add game-wide bans and the player history view.” |
| Build | **Agent:** “I’m using `tdd` on the join check: deny ranked, allow casual. At the one-hour mark, ranked should allow the player back without deleting the ban record.” |
| Review and Deliver | **Agent:** “On the test servers, the ranked ban expired on time and its reason stayed in the dashboard. An admin’s game-wide ban blocked both servers; the API rejected the same action from a moderator.” |

## Included Skills

`engineering-workflow` leads the work from idea to delivery. The other skills fit where needed; a small change can go straight to implementation and review.

| Stage | Skill | Role in the Workflow |
|---|---|---|
| Install | [`workflow-preferences`](skills/workflow-preferences) | Helps you choose and save project or personal defaults. |
| Project Setup | [`github-project-setup`](skills/github-project-setup) | Connects the repo, tracker, and CI through the first verified PR. |
| Throughout | [`engineering-workflow`](skills/engineering-workflow) | Guides the conversation, chooses the next step, and follows the agreed scope through delivery. |
| Throughout (Optional) | [`model-routing`](skills/model-routing) | Recommends reasoning effort for the task and, when permitted, a model for a worker. |
| Discover | [`grilling`](skills/grilling) | Asks questions that change the design, such as whether a ban applies to one server or the whole game. |
| Discover | [`to-questionnaire`](skills/to-questionnaire) | Turns unanswered questions into a short questionnaire when someone outside the conversation has the answers. |
| Align | [`grill-with-docs`](skills/grill-with-docs) | Pairs the interview with `domain-modeling` so agreed terms and decisions are recorded as you go. |
| Design | [`domain-modeling`](skills/domain-modeling) | Defines terms such as *server ban* and *game-wide ban* so the dashboard, API, and tests use them consistently. |
| Design | [`codebase-design`](skills/codebase-design) | Helps choose module boundaries, public interfaces, and where to test them. |
| Plan | [`workflow-setup`](skills/workflow-setup) | Configures where the project records specs, tasks, and decisions before using the planning skills. |
| Plan | [`to-spec`](skills/to-spec) | Writes the agreed behavior and acceptance criteria into a spec in the project tracker. |
| Plan | [`to-tickets`](skills/to-tickets) | Splits the spec into independently testable tasks and records which must come first. |
| Build | [`tdd`](skills/tdd) | Starts with one failing test for agreed behavior, implements it, then refactors with the test passing. |
| Debug | [`diagnosing-bugs`](skills/diagnosing-bugs) | Reproduces a failure and tests possible causes before choosing a fix. An existing bug can start here. |
| Review | [`code-review`](skills/code-review) | Compares committed changes with a chosen starting point and checks product behavior and code standards separately. |
| Deliver | [`pr`](skills/pr) | Drafts a pull request description showing what changed, how it was tested, and who is affected. |
| Learn | [`retro`](skills/retro) | Reviews the work and proposes a check or instruction that would prevent a repeated mistake. |
| Learn | [`writing-for-agents`](skills/writing-for-agents) | Helps turn an accepted improvement into project instructions the next agent can follow. |
| Switch Sessions | [`handoff`](skills/handoff) | When switching agents at any stage, records decisions, evidence, and the next step so work can resume. |

See the [Skill Directory](docs/skills.md) for which skills run automatically and which you invoke.

## Credits

Adapted from [Matt Pocock's interview with NetworkChuck](https://www.youtube.com/watch?v=mU8WKII1gpk) and his [engineering skills](https://github.com/mattpocock/skills).

[Sources and Credits](SOURCES.md) · [MIT License](LICENSE)
