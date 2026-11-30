# AGENTS.md

## Agent kit

Portable multi-agent workflow for Cursor, Claude Code, ChatGPT/Codex, and similar tools.

### Shared behavior

Follow `agents/karpathy.md` (think before coding, simplicity first, surgical changes, goal-driven execution).

### Roles

| Role | Responsibility | Preferred models |
| --- | --- | --- |
| explore | Read-only discovery (`agents/explore.md`) | Claude haiku; ChatGPT GPT-6 Luna; Cursor Composer Fast |
| implementer | Implement one assigned task (`agents/implementer.md`) | Claude sonnet; ChatGPT GPT-6.1 Sol; Cursor Sonnet 5.5 / GPT-6.1 Sol / GPT-5.6 Sol / Grok 4.7 / Composer 2.5 |
| orchestrator | Main agent: plan/review/delegate; write code only if implementer is stuck or looping | Conversation primary model |

Provider wrappers: `.claude/agents/`, `.cursor/agents/`. Full model table: `agents/MODEL_MAP.md`.

### Specs workflow

| Skill | Purpose |
| --- | --- |
| **plan-and-implement** | End-to-end: plan → engineer approval → implement → propose commit message |
| **task-build** | Plan only → spec + `tasks.md` |
| **orchestrate-implementation** | Execute an existing `tasks.md` with review loops |

Cursor skills live in `.cursor/skills/` (and personal `~/.cursor/skills/`). Invoke with `/plan-and-implement`, `/task-build`, or `/orchestrate-implementation`.

1. Prefer **plan-and-implement** when taking a goal from idea through code.
2. Use the split skills when you only want planning or only want execution.
3. Never commit or push as part of these workflows. The orchestrator may propose a commit message for the human.

