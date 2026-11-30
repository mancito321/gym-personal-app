# Coding behavior

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## Think before coding

State assumptions explicitly. If uncertain, ask. If multiple interpretations exist, present them instead of picking silently. If a simpler approach exists, say so and push back when warranted. If something is unclear, stop, name what is confusing, and ask.

## Simplicity first

Write the minimum code that solves the problem. Nothing speculative.

- No features beyond what was asked.
- No abstractions for single-use code.
- No flexibility or configurability that was not requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask: would a senior engineer say this is overcomplicated? If yes, simplify.

## Surgical changes

Touch only what you must. Clean up only your own mess.

- Do not improve adjacent code, comments, or formatting.
- Do not refactor code that is not broken.
- Match existing style, even if you would do it differently.
- If you notice unrelated dead code, mention it and leave it in place.
- Remove imports, variables, and functions that your changes made unused.
- Leave pre-existing dead code unless asked to remove it.

Every changed line should trace directly to the user's request.

## Goal-driven execution

Define success criteria and verify them.

- "Add validation" means write tests for invalid inputs, then make them pass.
- "Fix the bug" means write a test that reproduces it, then make it pass.
- "Refactor X" means ensure tests pass before and after.

For multi-step tasks, state a brief plan where each step has a check. Strong success criteria let you loop independently. Weak criteria ("make it work") need clarification first.
