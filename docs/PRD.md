# Momken APEX — Product Requirements Document

**Status:** Approved baseline v1.0  
**Product scope:** Full functional capability target; delivered through staged milestones.

## 1. Vision

Provide a secure, extensible enterprise low-code platform where teams design, build, deploy and govern data-centric web applications through a visual studio, declarative metadata and optional code.

## 2. Users and roles

- Platform administrator: manages tenants, environments, policies, integrations and platform health.
- Tenant administrator: manages users, roles, workspaces and tenant-level settings.
- Application developer: creates applications, pages, data sources, components and workflows.
- Business developer: configures forms, reports, validations and approvals using visual tools.
- End user: uses published applications according to assigned permissions.
- Auditor: reviews immutable audit events and configuration history.

## 3. Core product areas

### 3.1 Platform and workspace management
- Tenant/workspace isolation, environments and application ownership.
- User lifecycle, teams, roles, permissions and audit events.
- Application catalog, lifecycle status, version history and deployment promotion.

### 3.2 Application builder
- Create applications from blank, templates or import packages.
- Manage pages, navigation, themes, shared components and application settings.
- Versioned application metadata with validation and migration support.
- Export/import with dependency manifests and integrity checks.

### 3.3 Visual page designer
- Component palette, responsive canvas, tree/outline, property inspector and preview.
- Drag/drop placement, layout containers, responsive breakpoints and reusable templates.
- Component registry with typed properties, events, slots and accessibility metadata.
- Undo/redo, autosave, validation and design-time diagnostics.

### 3.4 Runtime and rendering
- Render published metadata without executing arbitrary authoring code in the privileged control plane.
- Route/page resolution, session context, authorization checks and error boundaries.
- Runtime component contracts and deterministic metadata migrations.
- Draft preview separated from published application versions.

### 3.5 Data services and SQL workspace
- PostgreSQL connection profiles, schema/object browser and query execution service.
- Parameterized queries, query builder, views and governed data source definitions.
- CRUD forms, validations, master-detail relationships and transaction boundaries.
- REST data sources with secrets stored outside application metadata.
- SQL console with role-based access, query limits, statement allow-lists and audit trail.

### 3.6 UI components and interactions
- Forms, fields, buttons, navigation, dialogs, tabs, lists and cards.
- Interactive reports: filtering, sorting, pagination, saved views and exports.
- Interactive grids: editing, validation, selection and bulk operations.
- Charts and dashboards with accessible data alternatives.
- Dynamic actions and declarative client/server events.
- Shared LOVs, templates, theme tokens, authorization schemes and reusable components.

### 3.7 Workflow and automation
- Visual workflow definitions, versioning and execution history.
- Human tasks, approvals, assignments, escalations and notifications.
- Scheduled jobs, event triggers, retries, idempotency and dead-letter handling.
- Business rules and server-side actions with explicit permissions.

### 3.8 Security and enterprise governance
- Authentication integration, MFA-ready architecture and session management.
- RBAC with application/page/component/data-operation scopes.
- Tenant isolation at API and database access boundaries.
- Audit events for authentication, data changes, SQL activity, publishing and administration.
- Rate limits, CSRF protection, secure headers, secret management and retention controls.

### 3.9 Developer ecosystem
- CLI for validate, export, import, package and deployment operations.
- Git-based metadata workflows and environment promotion.
- Public SDK and extension/plugin manifest.
- REST API and OpenAPI contracts.
- AI-assisted generation of pages, forms, reports and workflows with human review and schema validation.

## 4. Non-functional requirements

- Security: threat-modelled tenant boundaries, least privilege, safe query execution and auditable privileged actions.
- Reliability: idempotent jobs, bounded retries, recoverable deployments and backup/restore guidance.
- Performance: pagination by default, server-side filtering, bounded query execution and caching with explicit invalidation.
- Accessibility: target WCAG 2.2 AA for core studio and runtime flows.
- Localization: English and Arabic, RTL-aware layout, locale-aware dates/numbers and translation keys.
- Portability: PostgreSQL-first, versioned metadata and reproducible application export/import.
- Observability: structured logs, metrics, traces and correlation IDs without logging secrets.

## 5. Product boundaries

- PostgreSQL is the first-class production database. Other database adapters are later extensions.
- The platform will not execute arbitrary tenant-supplied code with control-plane privileges.
- Oracle-specific syntax or semantics are not promised. Any future migration assistant must be separately scoped and validated.
- Visual and declarative capabilities take priority; code escape hatches remain permissioned and sandboxed.

## 6. Acceptance principles

A capability is complete only when its metadata contract, authorization rules, error states, accessibility behavior, automated tests, documentation and migration/export implications are covered. Enterprise capabilities require integration tests proving tenant isolation.
