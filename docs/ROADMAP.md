# Momken APEX — Execution Roadmap

**Delivery mode:** sequential milestones with working vertical slices.  
**Scope:** full capability target; no promise of immediate one-release parity.

## Milestone 0 — Repository and governance
- Public repository, license, contribution/security policies and product docs.
- Monorepo conventions, CI quality gates, ADR process and issue templates.
- Exit: repository is reproducible, documented and CI can validate a baseline change.

## Milestone 1 — Platform foundation
- pnpm/Turborepo workspace; Studio, API and runtime app boundaries.
- PostgreSQL/Drizzle migration baseline and Redis job infrastructure.
- Shared contracts, logging, configuration and health endpoints.
- Exit: CI builds all workspaces; API health check and database migration integration test pass.

## Milestone 2 — Identity, tenancy and application metadata
- Tenant/workspace model, membership, roles and permission policy.
- Application/page/component metadata schema and schema migration registry.
- Create/list/update application APIs with tenant isolation.
- Exit: cross-tenant tests prove isolation; metadata schema round-trips and validates.

## Milestone 3 — Studio shell and design system
- Responsive RTL/LTR shell, navigation, app catalog and workspace context.
- shadcn/ui v4 foundation, theme tokens, locale switching and accessibility baseline.
- Exit: keyboard-accessible studio shell and Arabic RTL smoke tests pass.

## Milestone 4 — Visual page designer
- Component registry, canvas, outline, property inspector and responsive preview.
- Drag/drop layout, undo/redo, autosave and validation diagnostics.
- Exit: author can create, edit, save and preview a multi-component page.

## Milestone 5 — Runtime and publishing
- Versioned immutable publish snapshots, runtime bootstrap and renderer.
- Routing, sessions, authorization and runtime error boundaries.
- Exit: published application renders for an authorized end user; draft edits do not alter published version.

## Milestone 6 — Data services and SQL workspace
- PostgreSQL object browser, connection profiles and governed query execution.
- Forms, CRUD, query builder, validations, pagination and REST data sources.
- Exit: end-to-end form/report flow with tenant-scoped data and SQL security tests.

## Milestone 7 — Rich UI and shared components
- Interactive reports, grids, charts, LOVs, templates, dynamic actions and shared components.
- Exit: filtering, sorting, editing, events and reusable component tests pass.

## Milestone 8 — Workflow and automation
- Workflow designer, approvals, human tasks, schedules, triggers and execution history.
- Retries, idempotency, queue observability and dead-letter handling.
- Exit: approval workflow completes with auditable state transitions and retry tests.

## Milestone 9 — Enterprise governance
- SSO integration, policy administration, audit viewer, environments and deployment promotion.
- Export/import, backup/restore guidance, observability and operational hardening.
- Exit: security review, recovery drill and tenant-isolation suite pass.

## Milestone 10 — Developer ecosystem and AI
- CLI, SDK, plugin manifests, Git metadata workflows and AI-assisted authoring.
- Exit: application can be validated/exported/imported from CLI; generated metadata is schema-validated and human-reviewed.

## Milestone 11 — Capability parity and release hardening
- Maintain public capability matrix against documented APEX concepts.
- Close critical gaps, performance/load tests, accessibility and security review.
- Publish versioned release with migration, support and operational docs.
- Exit: all declared v1 capabilities have evidence-backed acceptance tests; unsupported items remain clearly listed.

## Delivery policy

Issues are implemented sequentially within each milestone. Every implementation change uses a feature branch and pull request. No production deployment, destructive migration or external integration is performed without explicit approval. A milestone is complete only when its exit criteria are evidenced by CI or documented test output.
