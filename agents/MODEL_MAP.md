# Model preferences by role

Use these defaults when the host supports choosing a model. If a named model is unavailable, pick the closest cheaper/faster option for explore and the closest stronger option for implement.

## explore

| Provider | Preferred model |
| --- | --- |
| Claude Code | haiku |
| ChatGPT / Codex | GPT-6 Luna |
| Cursor | Composer Fast |

## implementer

| Provider | Preferred model |
| --- | --- |
| Claude Code | sonnet |
| ChatGPT / Codex | GPT-6.1 Sol |
| Cursor | Sonnet 5.5, GPT-6.1 Sol, GPT-5.6 Sol, Grok 4.7, or Composer 2.5 |

## orchestrator (main agent)

Use the conversation's primary model. Prefer a strong reasoning model when available. The orchestrator reviews work and only writes code when the implementer is stuck or looping.
