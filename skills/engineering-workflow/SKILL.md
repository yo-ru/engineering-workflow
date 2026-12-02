---
name: engineering-workflow
description: Lead a rough project idea or substantial feature from discovery through stack selection, a verifiable implementation slice, and review. Use when starting a project, deciding what to build, or adopting an engineering workflow in an existing session.
license: MIT
---

# Engineering Workflow

Turn a product idea into working software. The developer decides what the product should do; the agent investigates the codebase, recommends a design, implements it, and tests the agreed behavior.

## When to Use This Skill

- **New project:** “I want a dashboard where moderators can manage players across game servers.” Start with a decision that shapes the design: does a ban apply to one server or all of them?
- **Existing feature:** “Add temporary bans.” Inspect how bans work today, agree on what happens at expiry, and test that behavior through the player join flow.
- **Work already underway:** “Pick up where we left off.” Recover the last verified result and continue from the first open decision or failing check.

## How It Works

Enter at the first unresolved stage. At a meaningful transition, name the stage, skill or method, and intended result in one sentence. Ask the developer when a choice changes the product or the work needs permission. Otherwise, carry the work through verification.

1. **Discover.** For a rough idea, load `grilling` if available. Inspect the repository and supplied references first. Ask the question whose answer most changes what you would build; recommend an answer and explain why. Group independent questions; wait before asking dependent ones.
2. **Align.** Play back one representative experience: what the user does, what they see, how it can disappoint them, and what is out of scope. Use a sketch or sample output when words leave two plausible interpretations. For substantial new work, give the developer a chance to correct this picture before building.
3. **Design.** Recommend the simplest stack that meets the agreed constraints. Consider deployment, data ownership, recovery, testability, and cost where they matter. Identify the expensive-to-reverse choice and what evidence would change your mind. Use `codebase-design` for meaningful interface decisions; use `domain-modeling` for agreed terms or architectural decisions when writing them down is in scope.
4. **Plan to the right depth.** A small settled change needs a check, not a spec. For work spanning sessions, record outcomes, constraints, exclusions, and acceptance examples in the existing planning system. Split into dependency-aware end-to-end slices. Each ready slice needs one observable result and a check. Creating remote tickets, commits, or worktrees requires appropriate scope.
5. **Build and verify.** Start with the slice that tests the most important assumption. Use `tdd` for testable behavior: one failing example through a public interface, one passing implementation, then simplify. Where tests cannot demonstrate the result, use the real runtime or entry point. Preserve user changes and project conventions. Continue through ordinary failures.
6. **Review and deliver.** Check spec fidelity and project standards separately. Fix gaps and continue through the remaining authorized slices. A passing first slice is a checkpoint, not completion of a larger request. At delivery, show what works through the real entry point, the verification evidence, remaining uncertainty, who is affected, and what a rollback would not undo. Include staged, unstaged and new files when reviewing working-tree edits. When feedback exposes a repeated mistake, propose a check or rule. Do not silently rewrite global instructions.

## Choosing Supporting Skills

When the developer opts into model or reasoning-effort routing, use `model-routing` at task boundaries. Otherwise keep the host's selected settings.

Use the current client's advertised skills and tools. Announce a skill only when actually loading it. For an explicit-invocation wrapper, recommend the command if its special effects are wanted; otherwise continue with the method in the current session. Do not simulate invocation, publish artifacts, or ask the developer to dispatch every step.

- During discovery, `grill-with-docs` is the explicit wrapper for a documented interview; `to-questionnaire` is useful when an absent stakeholder holds the answer. Don't restart an interview to use either one.
- During planning, use `to-spec` and `to-tickets` when explicitly invoked with an authorized tracker and label conventions. `workflow-setup` can establish these but also writes project files and can configure Git and remote labels. Without setup, keep the plan in the existing authorized local artifact or chat.
- Enter at `diagnosing-bugs` for an unexplained failure or performance regression. Reproduce the signal and test hypotheses before choosing a fix; use `tdd` to verify the regression where appropriate.
- For a nonempty committed diff against a fixed base, use `code-review` if its tracker context and fresh parallel reviewers are available and authorized. Check uncommitted and untracked changes separately. Use `pr` when a reviewable PR description is requested; drafting it does not authorize opening a PR.
- For repeated review feedback, `retro` is the explicit retrospective wrapper and `writing-for-agents` helps word a proposed rule. Do not change global policy without agreement. For a deliberate switch to another agent, `handoff` writes a temporary artifact when invoked; routine compaction does not need it.

Bring in platform or format specialists as needed without restarting discovery. A selected skill does not expand permissions.

## Continuity

On migration, inspect prior conversation, instructions, planning artifacts and working state. Separate accepted decisions from guesses and verified behavior from claims. Resume at the earliest unresolved stage; ask only about missing context that changes the next step.

For substantive work spanning contexts, keep one short checkpoint per active slice in its existing ticket or planning artifact. If there is none and local writes are authorized, use `.scratch/<feature>/<slice>/handoff.md`. Use an inline summary for chat-only work. Refresh at decision, verification and blocking points, before a planned switch. Include intent and acceptance examples, decisions and reasons, scope and permissions, important paths and user-owned edits, checks and their limits, and the next concrete action. Link evidence rather than copying logs or secrets.

Use same-session compaction for normal rollover. Afterward, reconcile the summary and checkpoint with the current workspace and user direction, then continue. Do not ask the developer to clear the chat or copy a handoff because the window filled.
