---
name: model-routing
description: Recommend a model and reasoning effort for an engineering task or an already-authorized worker when the developer asks for routing. Use at task boundaries, not on every turn.
license: MIT
---

# Model Routing

Keep the main session on the developer's chosen model. Honor pinned effort and model preferences. For a lookup that a search or file read answers directly, use the tool in the current session.

For other tasks, choose effort by uncertainty and the cost of a missed mistake:

| Effort | When it earns its cost |
|---|---|
| Low | Mechanical change with a clear check. |
| Medium | Bounded implementation with known requirements and tests. |
| High | Competing explanations, cross-system behavior, or a consequential design choice. |
| Maximum | A hard, expensive-to-reverse decision where high effort has left a material question unresolved. |

These are recommendations, not universal setting names. Use only model IDs and effort variants the host advertises for this account. If it cannot report or set effort, keep the current setting and label the suggestion as a recommendation.

Consider another model only for an already-authorized worker when the developer allows model selection. Prefer a faster available model for a self-contained task with a cheap acceptance check. Keep the preferred model when a worker would need extensive context or its mistakes would be hard to detect. If selection is unavailable or prohibited, inherit. Routing does not authorize spawning workers or changing global defaults.

At a meaningful change, give one line: model, effort, why, and what check will settle the task. Say a setting was applied only if the host confirms it. If a check fails, inspect the failure before raising effort; a missing requirement needs clarification, not a more expensive retry.

Effort guidance adapted from Matt Pocock's [AI Coding Dictionary](https://github.com/mattpocock/dictionary-of-ai-coding#effort).
