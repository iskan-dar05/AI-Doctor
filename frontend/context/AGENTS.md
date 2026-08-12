## Application Building Context

This repository is shared by frontend and backend work.
Use this file as the entry point for product decisions,
architecture, and implementation guidelines.

Read the following files in order before implementing or
making any architectural decision:

1. `context/project-overview.md` — product definition,
   goals, features, and scope for the full system
2. `context/architecture.md` — system structure,
   boundaries, service responsibilities, storage model,
   and invariants
3. `context/api-contracts/` — shared API and data contract
   definitions for frontend and backend
4. `context/ui-context.md` — frontend UI conventions,
   theme, colors, typography, accessibility, and UX rules
5. `context/code-standards.md` — implementation rules
   and conventions for all code across services
6. `context/ai-workflow-rules.md` — development workflow,
   scoping rules, delivery approach, and collaboration norms
7. `context/progress-tracker.md` — current phase,
   completed work, open questions, and next steps

If you add new shared or service-specific docs, place them in
`context/feature-specs/`, `context/api-contracts/`, or
`context/shared/` as appropriate.

Update `context/progress-tracker.md` after each meaningful
implementation change.

If implementation changes the architecture, scope, or standards
documented in the context files, update the relevant file before
continuing.
