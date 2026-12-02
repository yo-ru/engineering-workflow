# Skill Directory

Install `engineering-workflow` and the skills you need. **Automatic:** the agent can select the skill. **Explicit:** you invoke it.

| Stage | Skill | Mode | When to use it |
|---|---|---|---|
| Install | [workflow-preferences](../skills/workflow-preferences) | Explicit | Choose, preview, update, or remove saved workflow preferences. |
| Project Setup | [github-project-setup](../skills/github-project-setup) | Explicit | Bootstrap GitHub and verify CI on a real PR. |
| Throughout | [model-routing](../skills/model-routing) | Automatic on request | Match reasoning effort to the task. Keep the preferred model unless worker routing is authorized. |
| Discovery | [grilling](../skills/grilling) | Automatic | Turn a rough idea into decisions; investigate facts before asking the owner. |
| Discovery | [grill-with-docs](../skills/grill-with-docs) | Explicit | Combine `grilling` and `domain-modeling` when terms and decisions should be recorded during the interview. |
| Discovery | [to-questionnaire](../skills/to-questionnaire) | Explicit | Write questions for a decision-maker who isn't in the conversation. |
| Design | [domain-modeling](../skills/domain-modeling) | Automatic | Record agreed domain vocabulary and consequential decisions. |
| Design | [codebase-design](../skills/codebase-design) | Automatic | Decide where an interface or test boundary belongs. |
| Planning | [workflow-setup](../skills/workflow-setup) | Explicit | Configure tracker, labels and project guidance. Depending on choices it can initialize Git or write remotely. Read its proposed changes first. |
| Planning | [to-spec](../skills/to-spec) | Explicit | Turn an agreed conversation into a spec in the configured tracker. |
| Planning | [to-tickets](../skills/to-tickets) | Explicit | Publish approved end-to-end slices and blocking relationships to the configured local or hosted tracker. |
| Build | [diagnosing-bugs](../skills/diagnosing-bugs) | Automatic | Get a repeatable signal for an intermittent failure or performance regression before choosing a fix. |
| Build | [tdd](../skills/tdd) | Automatic | Prove one observable behavior at a time through a public interface. |
| Review | [code-review](../skills/code-review) | Automatic | Review a nonempty committed diff against a fixed base, with fresh parallel reviewers. Use direct review for dirty files or where delegation isn't available. |
| Delivery | [pr](../skills/pr) | Automatic | Draft a PR description with evidence and blast radius. Drafting does not authorize publication. |
| Learning | [retro](../skills/retro) | Explicit | Identify a check or instruction that would prevent a repeated correction; uses `writing-for-agents`. |
| Learning | [writing-for-agents](../skills/writing-for-agents) | Automatic | Make a durable project instruction clear enough for the next agent to use. |
| Continuity | [handoff](../skills/handoff) | Explicit | Write a portable summary in the OS temp directory for a deliberate switch. Ordinary context rollover stays in the current session. |

Without an authorized tracker, the lead skill keeps acceptance criteria and dependencies in local notes or chat.

### Available Upstream

- [`prototype`](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/prototype) commits exploratory work.
- [`implement`](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/implement) commits before review.
- [`implement-spec`](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/implement-spec) manages branches, workers, and tracker updates.
