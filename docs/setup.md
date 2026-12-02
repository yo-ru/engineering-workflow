# Installation and Activation

## Agent-Led Setup

1. Explain the workflow with one example from the developer’s project. Offer a [chat-only trial](../skills/engineering-workflow/SKILL.md), project install, global install, or skip. A trial reads the lead skill without writing files.
2. For an install, identify the client and check for existing skills with the same names. Recommend a scope and skill selection, show what would change, and wait for confirmation.
3. Run the installer for the approved client, scope, and skills. For a project install, run it from the developer’s project directory. Ask separately before changing default instructions or [compaction settings](context.md).
4. Verify with `npx skills list` (add `-g` for global installs). Check the client’s skill picker when available.
5. Offer [Workflow Preferences](../skills/workflow-preferences/SKILL.md): “Want to save how you like projects run, or keep the defaults?” If accepted, follow the helper and preview the edit before writing. Skip this for a chat-only trial. CLI-only installs can ask for `workflow-preferences` later.
6. Start with “Use engineering-workflow. I want to build…” For a new GitHub repo with CI, ask for [`github-project-setup`](../skills/github-project-setup/SKILL.md).

## CLI Commands

The [Vercel Labs `skills` CLI](https://github.com/vercel-labs/skills) requires Git and Node.js 22.20+.

| Goal | Command |
|---|---|
| Choose skills and agents interactively | `npx skills add yo-ru/engineering-workflow` |
| Install all bundled skills for Codex, Claude Code, and OpenCode | `npx skills add yo-ru/engineering-workflow -a codex claude-code opencode --skill '*' -y` |
| Install for Codex across projects | `npx skills add yo-ru/engineering-workflow -g -a codex --skill '*' -y` |
| Preview the skill names without installing | `npx skills add yo-ru/engineering-workflow --list` |
| List installed project skills | `npx skills list` |
| Remove selected project skills interactively | `npx skills remove` |

- **ZIP:** Replace `yo-ru/engineering-workflow` with the extracted folder’s path.
- **Existing skills:** `-y` skips confirmation. Use the interactive install to review name collisions.
- **Global installs:** Add `-g` to list or remove. Keep shared skills you still use.

### Make It the Default (Optional)

Say “Use engineering-workflow,” or add this to your agent instructions:

> For rough project ideas, substantial features, or session migrations, use the `engineering-workflow` skill, announce each meaningful transition, and continue through verification. Keep routine fixes short.

Use `AGENTS.md` for Codex or OpenCode and `CLAUDE.md` for Claude Code. If Claude imports `AGENTS.md`, add the line there once. See [Other Clients](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) for supported adapters. Clients without a skill loader can read a local copy of the lead skill.

### Moving from Idea to Slice

Compare existing skills before updating. For a manual install, back up your instructions and replace the old workflow pointer with the line above. Keep your checkpoints and existing context plugin.
