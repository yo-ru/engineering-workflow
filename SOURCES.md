# Sources and Credits

## Method

Matt Pocock described and demonstrated the engineering workflow in NetworkChuck's [How to Actually Code with AI (ft. Matt Pocock)](https://www.youtube.com/watch?v=mU8WKII1gpk).

Useful starting points:
- [13:45: teleprompter example](https://youtu.be/mU8WKII1gpk?t=825) and [19:02: questions after inspecting the code](https://youtu.be/mU8WKII1gpk?t=1142).
- [25:18: when to implement directly versus write a spec](https://youtu.be/mU8WKII1gpk?t=1518).
- [37:27: reviewing the spec and project standards separately](https://youtu.be/mU8WKII1gpk?t=2247) and [42:10: learning from review](https://youtu.be/mU8WKII1gpk?t=2530).

[`engineering-workflow`](skills/engineering-workflow/SKILL.md) is this toolkit's adaptation.

## Bundled Skills

The toolkit's [model-routing skill](skills/model-routing) adapts effort guidance from Matt Pocock's [AI Coding Dictionary](https://github.com/mattpocock/dictionary-of-ai-coding#effort).

Source: [mattpocock/skills at `fe3b143d`](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643).

Credit: **Matt Pocock**, MIT license.

| Local directory | Original directory, including supporting files |
|---|---|
| [code-review](skills/code-review) | [engineering/code-review](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/code-review) |
| [codebase-design](skills/codebase-design) | [engineering/codebase-design](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/codebase-design) |
| [diagnosing-bugs](skills/diagnosing-bugs) | [engineering/diagnosing-bugs](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/diagnosing-bugs) |
| [domain-modeling](skills/domain-modeling) | [engineering/domain-modeling](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/domain-modeling) |
| [grill-with-docs](skills/grill-with-docs) | [engineering/grill-with-docs](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/grill-with-docs) |
| [grilling](skills/grilling) | [productivity/grilling](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/grilling) |
| [handoff](skills/handoff) | [productivity/handoff](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/handoff) |
| [pr](skills/pr) | [engineering/pr](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/pr) |
| [retro](skills/retro) | [engineering/retro](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/retro) |
| [workflow-setup](skills/workflow-setup) | [engineering/setup-matt-pocock-skills](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/setup-matt-pocock-skills) |
| [tdd](skills/tdd) | [engineering/tdd](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/tdd) |
| [to-questionnaire](skills/to-questionnaire) | [productivity/to-questionnaire](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/to-questionnaire) |
| [to-spec](skills/to-spec) | [engineering/to-spec](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-spec) |
| [to-tickets](skills/to-tickets) | [engineering/to-tickets](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-tickets) |
| [writing-for-agents](skills/writing-for-agents) | [productivity/writing-for-agents](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/writing-for-agents) |

Matt's PR skill credits Dex Horthy (HumanLayer) for the visual summary format adapted from [show-me](https://github.com/humanlayer/skills/blob/main/plugins/show-me/skills/show-me/SKILL.md).

## Client Integrations

Packaging follows the [Agent Skills specification](https://agentskills.io/specification). One-line installation and client discovery are provided by [Vercel Labs' skills CLI](https://github.com/vercel-labs/skills).

| Client | Official documentation used |
|---|---|
| Codex | [Agent skills](https://developers.openai.com/codex/skills/), [project instructions](https://developers.openai.com/codex/guides/agents-md/), [config reference](https://developers.openai.com/codex/config-reference/) |
| OpenCode V2 | [Instructions](https://opencode.ai/docs/instructions/), [skill discovery and precedence](https://opencode.ai/docs/skills/), [server plugin model transforms and session hooks](https://opencode.ai/docs/build/plugins/server), [context compaction](https://opencode.ai/docs/compaction) |
| Claude Code | [Instruction files and imports](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [compaction and session continuity](https://code.claude.com/docs/en/how-claude-code-works#the-context-window), [auto-compact settings](https://code.claude.com/docs/en/model-config#context-window-and-auto-compaction) |
