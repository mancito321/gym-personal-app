# Portable agent prompts

Canonical role prompts for this repository. Provider-specific wrappers point here.

| File | Role |
| --- | --- |
| [karpathy.md](karpathy.md) | Shared coding behavior |
| [explore.md](explore.md) | Read-only discovery |
| [implementer.md](implementer.md) | Task implementation |
| [MODEL_MAP.md](MODEL_MAP.md) | Preferred models by provider |

Provider mirrors:

- Claude Code: `.claude/agents/`
- Cursor: `.cursor/agents/`
- ChatGPT / Codex: roles described in root `AGENTS.md` (use these files as the prompts)

End-to-end Cursor workflow: `.cursor/skills/plan-and-implement` (chains `task-build` then `orchestrate-implementation`).
