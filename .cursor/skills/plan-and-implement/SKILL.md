---
name: plan-and-implement
description: >-
  End-to-end workflow: run task-build to produce a reviewed spec and tasks.md,
  then run orchestrate-implementation to execute it with explore/implementer
  review loops, and propose a commit message without committing or pushing. Use
  when the user asks to plan and implement, build a feature end-to-end, run the
  full agent kit workflow, or ship a goal from idea through code.
---

# plan-and-implement

## Goal

Take a goal from idea to implemented code in one workflow:

1. **Plan** with `task-build`
2. **Gate** on engineer approval of the spec + `tasks.md`
3. **Execute** with `orchestrate-implementation`
4. **Propose** a commit message — never commit or push

## Hard rules

- Follow `agents/karpathy.md` when present.
- Do not skip the approval gate between plan and execute.
- Do not start coding during the planning phase.
- Never commit or push.

## Progress checklist

```text
plan-and-implement:
- [ ] Phase A — task-build (spec + tasks.md)
- [ ] Phase A gate — engineer approves plan
- [ ] Phase B — orchestrate-implementation
- [ ] Finalize — summary + proposed commit message (no commit/push)
```

## Phase A — Plan (`task-build`)

Read and follow the full `task-build` skill (first existing path wins):

1. `.cursor/skills/task-build/SKILL.md`
2. `~/.cursor/skills/task-build/SKILL.md`

Produce:

- `<specs-root>/<slug>/README.md`
- `<specs-root>/<slug>/tasks.md`

Stop when `tasks.md` is ready for review. Do not implement yet.

## Phase A gate — Engineer approval

Show the engineer:

- Spec path
- Goal + acceptance criteria
- Implementation order / parallel layers
- Open questions (must be empty or explicitly deferred)

Ask: **Approve execution, request changes, or abort?**

| Reply | Action |
| --- | --- |
| Approve | Continue to Phase B |
| Changes | Update spec/`tasks.md`, re-gate |
| Abort | Stop; leave artifacts as-is |

Do not enter Phase B without explicit approval.

## Phase B — Execute (`orchestrate-implementation`)

Read and follow the full `orchestrate-implementation` skill on the approved `tasks.md` (first existing path wins):

1. `.cursor/skills/orchestrate-implementation/SKILL.md`
2. `~/.cursor/skills/orchestrate-implementation/SKILL.md`

- Main agent = orchestrator (review only; code only if implementer stuck/looping)
- `explore` = read-only discovery
- `implementer` = one task at a time

Review loop: findings → resolve / reject / defer → rereview until clean.

## Finalize

1. Summarize completed tasks, blockers, and deferred follow-ups.
2. Propose a commit message (why over what; 1–2 sentences).
3. State clearly: **not committed, not pushed.**

## When to use the parts alone

| Need | Skill |
| --- | --- |
| Plan only | `task-build` |
| Execute an existing `tasks.md` | `orchestrate-implementation` |
| Plan then implement in one go | `plan-and-implement` (this skill) |
