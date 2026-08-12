# AI Workflow Rules

## Approach

Build this project incrementally using a spec-driven workflow.
Use shared context files to define what to build, how to build
it, and the current state of progress. Always implement against
these specs — do not infer or invent behavior from scratch.

This repository is shared by frontend and backend work.
Documents in `context/feature-specs/`, `context/api-contracts/`,
and `context/shared/` should inform both service implementations.

## Scoping Rules

- Work on one feature unit at a time
- Prefer small, verifiable increments over large speculative changes
- Keep frontend and backend changes aligned on the same feature
- Do not combine unrelated system boundaries in a single implementation step

## When to Split Work

Split an implementation step if it combines:

- UI changes and backend API or database changes without a clear contract
- Multiple unrelated API routes or services
- Deployment changes and feature changes in one step
- Behavior not clearly defined in the context files

If a change cannot be verified end to end quickly, the scope is too broad — split it.

## Handling Missing Requirements

- Do not invent product behavior not defined in the context files
- If a requirement is ambiguous, resolve it in the relevant context file before implementing
- If a requirement is missing, add it as an open question in `progress-tracker.md` before continuing
- For shared contracts, update `context/api-contracts/` first, then implement frontend/backend to match

## Deployment and Infrastructure

- Keep deployment configuration separate from feature implementation
- Store Docker and Kubernetes manifests in `infra/docker/` and `infra/k8s/`
- When adding a deployment change, document the intention in `progress-tracker.md`
- Verify service boundaries and environment requirements before deploying

## Protected Files

Do not modify the following unless explicitly instructed:

- Generated or library files under `components/`, `node_modules/`, or other generated output
- Shared contract or spec files in `context/` unless the change is agreed and documented
- Deployment manifests only when the change is related to infrastructure or service wiring

## Keeping Docs in Sync

Update the relevant context file whenever implementation changes:

- System architecture or boundaries
- Shared API contracts or data models
- Code conventions or standards
- Feature scope or workflow expectations
- Deployment and infrastructure requirements

## Before Moving to the Next Unit

1. The current unit works end to end within its defined scope
2. Frontend and backend changes agree on the interface and behavior
3. No invariant from `architecture.md` was violated
4. `progress-tracker.md` reflects the completed work
5. `npm run build` passes for frontend and any backend build/test commands pass
