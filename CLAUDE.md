# CLAUDE.md

Project instructions for Claude Code and compatible agents.

## Shared behavior

Follow `agents/karpathy.md` on every coding task.

## Agent roles

- **explore** (read-only): `.claude/agents/explore.md` — tools Read/Grep/Glob; model haiku
- **implementer**: `.claude/agents/implementer.md` — implements one task; model sonnet; never commit/push
- **orchestrator**: main session — plans, reviews, delegates; writes code only if implementer is stuck or looping

Canonical prompts live in `agents/`. Model preferences: `agents/MODEL_MAP.md`.

## Specs and execution

- End-to-end (Cursor): `plan-and-implement` → task-build, engineer gate, then orchestrate-implementation
- Planning only: `task-build` → writes under the project specs root
- Execution only: `orchestrate-implementation` → executes `tasks.md` with review loops
- Project skill files: `.cursor/skills/`
- Never commit or push unless the human explicitly asks outside these workflows
