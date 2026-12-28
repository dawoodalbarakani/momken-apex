# Momken APEX — Execution Roadmap

**Delivery mode:** sequential milestones with working vertical slices.  
**Scope:** full capability target; delivered through evidence-based releases, not a one-shot clone.

## Milestone 0 — Repository and governance
- Public repository, Apache-2.0 license, contribution/security policies and product docs.
- Monorepo conventions, CI quality gates, ADR process and issue templates.
- Exit: repository is reproducible, documented and CI validates a baseline change.

## Milestone 1 — Platform foundation
- pnpm/Turborepo workspace; Studio, API and Runtime application boundaries.
- PostgreSQL/Drizzle migration baseline and Redis/BullMQ infrastructure.
- Shared contracts, logging, configuration and health endpoints.
- Exit: CI builds all workspaces; API and Runtime health checks and baseline tests pass.

## Milestone 2 — Identity, tenancy and authorization
- Tenant/workspace model, membership, roles and permission policies.
- Authentication boundary, session lifecycle and audit event foundation.
- Exit: cross-tenant integration tests prove isolation and policy checks fail closed.

## Milestone 3 — Application metadata and component registry
- Versioned application/page/component contracts and schemas.
- Metadata validation, deterministic migrations and component descriptors.
- Exit: round-trip, invalid payload, registry and compatibility tests pass.

## Milestone 4 — Studio shell and design system
- Responsive RTL/LTR shell, navigation, workspace switcher and app catalog.
- shadcn/ui v4 foundation, dark theme tokens, locale switching and accessibility baseline.
- Exit: keyboard-accessible studio shell and Arabic RTL smoke tests pass.

## Milestone 5 — Visual page designer
- Component palette, canvas, outline, property inspector and responsive preview.
- Drag/drop layout, undo/redo, autosave and validation diagnostics.
- Exit: author can create, edit, save and preview a multi-component page.

## Milestone 6 — Runtime and publishing
- Publish validation, immutable application snapshots and runtime renderer.
- Routing, session context, authorization and runtime error boundaries.
- Exit: published application renders for an authorized end user; draft edits cannot mutate published versions.

## Milestone 7 — Data services and SQL workspace
- PostgreSQL profiles, object browser and governed query execution.
- Query builder, CRUD forms, validations, pagination and REST data sources.
- Exit: end-to-end form/report flow with tenant-scoped data and SQL security tests.

## Milestone 8 — Rich UI and shared components
- Interactive reports, editable grids, charts, LOVs, templates, dynamic actions and shared components.
- Exit: filtering, sorting, editing, declarative events, accessibility and reuse tests pass.

## Milestone 9 — Workflow and automation
- Workflow designer, approvals, human tasks, schedules, triggers and execution history.
- Retries, idempotency, queue observability and dead-letter handling.
- Exit: approval workflow completes with auditable state transitions and retry tests.

## Milestone 10 — Enterprise governance and operations
- SSO/OIDC, policy administration, audit viewer, environments and deployment promotion.
- Observability, backup/restore, retention controls and operational hardening.
- Exit: security review, recovery drill and tenant-isolation suite pass.

## Milestone 11 — Developer ecosystem and AI
- CLI, SDK, plugin manifests, Git metadata workflows and AI-assisted authoring.
- Exit: app packages validate/export/import through CLI; plugins use least-privilege capabilities; AI output is schema-validated and human-reviewed.

## Milestone 12 — Capability parity and release hardening
- Evidence-based capability matrix against publicly documented APEX concepts.
- Performance/load, accessibility, security, upgrade and recovery testing.
- Exit: every declared v1 capability has acceptance evidence; unsupported items are explicit; release and rollback procedures are validated.

## Delivery policy

Issues are implemented sequentially within each milestone. Every implementation change uses a feature branch and pull request. No production deployment, destructive migration or external integration is performed without explicit approval. A milestone is complete only when its exit criteria are evidenced by CI or documented test output.
