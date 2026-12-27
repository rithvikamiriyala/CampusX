---
name: spec-kit
description: >-
  Spec-Driven Development (SDD) toolkit from github/spec-kit. Guides projects
  through a structured workflow: Constitution (project principles), Specify
  (user scenarios and requirements), Clarify (resolve ambiguities), Plan
  (architecture and technical design), Tasks (actionable task breakdown), and
  Implement (sequential execution and checklist verification). Use when starting
  a new feature, website, or refactoring project that benefits from clear
  specifications before coding.
---

# Spec Kit (Spec-Driven Development)

Based on [github/spec-kit](https://github.com/github/spec-kit). Instead of jumping straight into code, follow a disciplined specification-first workflow using the templates in `./templates/`.

## Workflow Phases

1. **Constitution** ([constitution-template.md](./templates/constitution-template.md))
   - Establish non-negotiable project principles, design standards, and constraints.
2. **Specify** ([spec-template.md](./templates/spec-template.md) & [commands/specify.md](./templates/commands/specify.md))
   - Define *what* to build and *why* (user scenarios, acceptance criteria, edge cases) without premature implementation details.
3. **Clarify** ([commands/clarify.md](./templates/commands/clarify.md))
   - Surface and resolve ambiguities or underspecified requirements before planning.
4. **Plan** ([plan-template.md](./templates/plan-template.md) & [commands/plan.md](./templates/commands/plan.md))
   - Derive the technical architecture, file structure, and design decisions from the spec.
5. **Tasks** ([tasks-template.md](./templates/tasks-template.md) & [commands/tasks.md](./templates/commands/tasks.md))
   - Break the plan into ordered, testable, independently verifiable tasks.
6. **Implement & Verify** ([commands/implement.md](./templates/commands/implement.md) & [checklist-template.md](./templates/checklist-template.md))
   - Execute tasks sequentially, check off the quality checklist, and validate the final output.
