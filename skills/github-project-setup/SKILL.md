---
name: github-project-setup
description: Set up a GitHub project through its first verified pull request. Use when the developer requests a repository, tracker, and working CI.
disable-model-invocation: true
license: MIT
---

# GitHub Project Setup

1. Inspect the workspace, Git status and remotes, GitHub account, existing workflows, and build/test commands. Read applicable preferences. Confirm the intended owner, repository, visibility, and allowed writes unless already specified. Default proposal: private repo, feature branches, owner merges.
2. Reuse the confirmed repository or create it if missing. Verify the remote's owner and repo before pushing. Never silently repoint an existing remote. For an empty repo, establish the default branch with an authorized initial commit before opening a PR. Keep unrelated edits out of commits.
3. Reuse existing tracker instructions. If missing, offer `workflow-setup` to record them. Use Issues for agreed work and `to-spec` or `to-tickets` when requested. Reuse existing issues and milestones; create a board only if requested.
4. Once the project has a runnable check, put its actual build and test commands in GitHub Actions for PRs and default-branch pushes. Reuse existing CI, toolchain, and lockfile. Keep workflow permissions read-only unless a job needs more. Run the checks locally; a placeholder green job doesn't verify a project.
5. Open or update an authorized feature PR and observe its checks. Fix failures caused by the change. Only after a successful run, and with permission, require the observed check names for the default branch. Preserve existing rules. If the plan or account disallows protection, report that separately from CI status.

Finish with the repo and PR links, actual check results, and anything awaiting approval. On reruns, reconcile existing resources before creating anything. Leave merges, deployments, and paid services to the developer unless explicitly authorized.
