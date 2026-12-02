# Context and Handoffs

When a decision changes, work stalls, or a check passes, the agent updates the ticket or handoff. It records scope, edits to preserve, what passed, and what to check next.

Compaction summarizes older turns so work can continue in the same chat. These optional settings target a 200k working window. Back up your config and keep smaller model limits.

- **OpenCode V2:** On versions supporting model transforms and the compaction hook (originally used on v2.4.3), copy [`index.ts`](../context/index.ts) into `.opencode/plugins/engineering-workflow-context/index.ts` in the project, or `~/.config/opencode/plugins/engineering-workflow-context/index.ts` globally. Merge `"compaction": {"auto": true, "background": true, "buffer": "10%", "keep": {"tokens": 15000}}` in the applicable `opencode.json(c)`. This starts compaction around 180k on a 200k working window. See [OpenCode compaction](https://opencode.ai/docs/compaction).
- **Claude Code:** On supported versions, merge `"autoCompactWindow": 200000` into the applicable `.claude/settings.json`. Under `## Compact Instructions` in `CLAUDE.md`, request that the summary retain intent, permissions, evidence, and next action. Check for model-specific overrides. See [Claude Code model configuration](https://code.claude.com/docs/en/model-config#context-window-and-auto-compaction).
- **Codex:** On versions exposing `model_auto_compact_token_limit`, set `model_auto_compact_token_limit = 180000` at the top level of the applicable `config.toml` for a large-window model. Use a lower threshold for a smaller model. See the [Codex configuration reference](https://developers.openai.com/codex/config-reference/).
- **Other Clients:** Use the client's compaction settings, if supported.

To uninstall, remove the added plugin and restore the previous settings.
