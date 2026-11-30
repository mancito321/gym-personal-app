---
name: task-build
description: >-
  Plans implementation work with the engineer: reads context, resolves questions,
  writes a spec under the project specs root, then produces tasks.md with dependency
  layers, parallel work, and implementation order. Use when the user asks to plan a
  feature, build a spec, create tasks.md, task-build, or turn a goal into an implementation plan.
---

# task-build

## Goal

Turn a goal into a reviewed spec and an executable `tasks.md`. Do not implement code in this skill.

## Specs root

1. If `agents/SPECS_ROOT` exists, use that relative path.
2. Else if `specs/` exists, use `specs/`.
3. Else if `docs/specs/` exists, use `docs/specs/`.
4. Else create `docs/specs/` and write a short README from the install-agent-kit specs template.

Output folder: `<specs-root>/<slug>/` where `slug` is a short kebab-case name agreed with the engineer.

## Workflow

Copy and track:

```text
task-build progress:
- [ ] 1. Gather context
- [ ] 2. Draft plan + questions
- [ ] 3. Iterate with engineer until decisions are clear
- [ ] 4. Write spec README.md
- [ ] 5. Plan review with engineer
- [ ] 6. Write tasks.md (layers, parallel, order)
- [ ] 7. Confirm ready for orchestrate-implementation
```

### 1. Gather context

- Read the user goal and any linked docs.
- Use the **explore** agent (or read-only search) for codebase facts.
- Follow `agents/karpathy.md` if present: surface assumptions and ambiguity.

### 2. Draft plan + questions

Produce a short plan:

1. Approach
2. Affected areas
3. Risks
4. Open questions (blocking vs non-blocking)

Ask the engineer only blocking questions first.

### 3. Iterate

- Resolve questions into the Decisions table.
- Reject speculative scope. Prefer the smallest plan that meets the goal.
- Stop and ask when multiple interpretations remain.

### 4. Write the spec

Create `<specs-root>/<slug>/README.md` using [templates/spec.md](templates/spec.md).

Must include: Goal, Context, Decisions, Open questions, Acceptance criteria, Risks.

### 5. Plan review

Show the engineer the spec. Ask:

- Missing constraints?
- Wrong sequencing?
- Anything that should stay out of scope?

Update the spec before tasks.

### 6. Write tasks.md

Create `<specs-root>/<slug>/tasks.md` using [templates/tasks.md](templates/tasks.md).

Rules for tasks:

- Each task is small enough for one implementer pass.
- Every task has verifiable **Done when** criteria.
- Group by dependency **layers**.
- Mark same-layer tasks `parallel: yes` only when they do not conflict on the same files.
- Provide an explicit **Implementation order** list.
- Keep a **Status** table (`pending` initially).

### 7. Handoff

Tell the engineer the paths written and that execution uses **orchestrate-implementation** on this `tasks.md`. Do not start implementation unless asked.

## Anti-patterns

- Writing code during planning
- Huge tasks without Done when criteria
- Parallelizing tasks that edit the same files
- Inventing project facts instead of exploring
