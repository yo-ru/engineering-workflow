---
name: workflow-preferences
description: Help a developer choose, update, or remove Engineering Workflow defaults during installation or on request. Preview the exact instruction-file edit before saving it.
disable-model-invocation: true
license: MIT
---

# Workflow Preferences

Start with one question: “What should I usually do without making you repeat it?” Offer examples if useful: GitHub or local issues, PRs or direct changes, preferred CI checks, model and reasoning preferences, when to pause for review. Skip topics they don't care about. Don't turn suggestions into defaults.

1. Ask whether the answers apply to this project or their own work across projects. A project `AGENTS.md` may be shared; keep personal choices in user scope unless they want them shared. Inspect the selected client's actual instruction file and imports. For Claude Code, use the existing `CLAUDE.md` or its imported `AGENTS.md`. If clients don't share a file, show each destination.
2. Read existing instructions first. Reuse compatible rules; ask about conflicts rather than silently overriding them. Turn answers into short, actionable lines. A preference for GitHub is not permission to create repositories, push, merge, or deploy.
3. Show the exact path and diff. Offer **save**, **revise**, or **skip**. On approval, re-read the file and merge only the agreed changes. Preserve unrelated text and line endings. If relevant text changed since preview, show the new diff first.
4. Keep one block between `<!-- engineering-workflow:preferences -->` and `<!-- /engineering-workflow:preferences -->`. Update it in place; identical answers need no write. If markers are incomplete or duplicated, preview a repair. For removal, delete only the approved block. Re-read to verify the result.

Example, only if chosen:

```md
<!-- engineering-workflow:preferences -->
Prefer GitHub Issues for planning and GitHub Actions for CI.
Use feature branches and PRs. Leave merging and deployment to me.
<!-- /engineering-workflow:preferences -->
```
