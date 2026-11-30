---
name: orchestrate-implementation
description: >-
  Orchestrates execution of a tasks.md plan: explore for reads, implementer for
  code, main agent reviews in a resolve/reject/defer loop until clean, then
  proposes a commit message without committing or pushing. Use when the user asks
  to execute a plan, run tasks.md, orchestrate implementation, or implement a
  reviewed spec.
---

# orchestrate-implementation

## Goal

Execute an existing `<specs-root>/<slug>/tasks.md` with role separation and review loops. Finish by giving the engineer a proposed commit message.

## Hard rules

based on the explore/implementer agent rules, the main agent will work as the orchestrator. Task reviewer and only write code when the implementation agent is stuck or in a loop. Implementator agent will write code, explorer agent with read files.

- Parse tasks in layer dependency; for each task an agent() call implements it.
- Each implementation is reviewed by orchestrator and loop into review → findings get resolved, rejected or deferred and rereviewed until clean. Create necessary specs.
- Finalize giving the engineer a commit message of the changes.
- **Never commit or push.**

Also follow `agents/karpathy.md` when present.

## Inputs

Require one of:

- Path to a `tasks.md`
- Spec slug under the project specs root (`agents/SPECS_ROOT`, else `specs/`, else `docs/specs/`)

Read the sibling spec `README.md` before starting.

## Role map

| Role | Who | Does |
| --- | --- | --- |
| orchestrator | Main agent | Sequence tasks, review diffs, decide resolve/reject/defer, unblock |
| explore | Subagent `explore` | Read-only codebase questions |
| implementer | Subagent `implementer` | Write code for one task; run checks; no git commit/push |

Model preferences: `agents/MODEL_MAP.md` when present.

## Workflow

```text
orchestrate progress:
- [ ] 1. Load spec + tasks.md; build layer graph
- [ ] 2. For each layer, run eligible tasks
- [ ] 3. For each task: implement → review loop until clean
- [ ] 4. Update task status + notes in tasks.md
- [ ] 5. Write/update any needed follow-up specs for deferred work
- [ ] 6. Propose commit message (do not commit/push)
```

### 1. Parse layers

- Read the dependency layers and implementation order.
- Within a layer, run `parallel: yes` tasks concurrently when the host supports parallel agent calls and file overlap is empty.
- Otherwise run sequentially in implementation order.

### 2. Implement one task

Spawn **implementer** with a focused brief:

- Task ID + statement
- Done when criteria
- Spec path + relevant constraints
- Files known to matter (from explore if needed)

If context is missing, spawn **explore** first. Do not dump the whole repo into the implementer brief.

### 3. Review loop

After each implementer return, the orchestrator reviews:

1. Diff vs task scope (flag unrelated changes)
2. Done when criteria met?
3. Checks run? Failures?
4. Karpathy violations (overbuild, drive-by refactors, hidden assumptions)

Classify each finding:

| Disposition | Meaning | Action |
| --- | --- | --- |
| resolve | Must fix now | Re-run implementer with the finding list |
| reject | Invalid/out-of-scope finding | Drop it; note why |
| defer | Real but not this task | Record in tasks.md notes + add/update a follow-up spec bullet |

Repeat **implement → review** until no open `resolve` findings remain for the task.

**Stuck / loop rule:** if implementer fails the same way twice with no new evidence, orchestrator may write the minimal fix directly, then re-enter review. Prefer unblocking over silent retries.

### 4. Status updates

Update the Status table in `tasks.md`:

- `in_progress` / `done` / `blocked` / `deferred-followup`
- Short notes (checks, deferrals)

### 5. Finalize

When the requested task set is done (or blocked with clear reasons):

1. Summarize completed task IDs and remaining blockers/defers.
2. Draft a commit message for the engineer (why over what; 1–2 sentences).
3. Explicitly state: **not committed, not pushed**.

## Anti-patterns

- Orchestrator writing all the code by default
- Implementer starting the next task unprompted
- Commit/push from any role
- Marking done without checking Done when criteria
- Infinite retries without changing the approach
