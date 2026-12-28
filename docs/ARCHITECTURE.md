# Momken APEX — Architecture

**Baseline:** v1.0  
**Style:** TypeScript monorepo, modular monolith first, extract services only when operational evidence justifies it.

## 1. System context

The platform has three trust zones:

1. **Studio/control plane:** authenticated authors design applications and manage metadata.
2. **Application runtime:** serves published application versions to end users with tenant- and application-scoped authorization.
3. **Integration boundary:** connects to PostgreSQL and external REST systems using managed credentials and narrowly scoped adapters.

The runtime must not inherit studio authoring privileges. Publishing is an explicit promotion of a validated, immutable application version.

## 2. Proposed repository topology

```text
apps/
  studio/                 Next.js authoring studio and platform console
  api/                    NestJS modular control-plane API
  runtime/                Published application runtime
packages/
  contracts/              Versioned JSON schemas and API DTOs
  kernel/                 Domain primitives and error/result types
  metadata/               Metadata validation, migrations and registry
  renderer/               Runtime component renderer and layout engine
  data/                    Data-source contracts and PostgreSQL adapter
  security/               Tenant context, RBAC and policy evaluation
  workflow/               Workflow definitions and execution contracts
  design-system/          Shared shadcn/ui v4 primitives and tokens
  sdk/                    Public extension and component SDK
  cli/                    Validate, export, import and deployment commands
  testkit/                Fixtures, factories and tenant-isolation helpers
infra/
  docker/                 Local development dependencies
  observability/          Metrics/logging configuration
  deployment/             Deployment examples and operational manifests
docs/
  adr/                    Architecture decision records
```

## 3. Technology baseline

- Language: TypeScript with strict compiler settings.
- Workspace: pnpm workspaces; Turborepo for task orchestration.
- Studio: Next.js App Router, React, Tailwind CSS and shadcn/ui v4.
- API: NestJS modular application with OpenAPI contracts.
- Runtime: independently deployable TypeScript application; metadata-only rendering by default.
- Database: PostgreSQL with Drizzle ORM and checked-in migrations.
- Queue/cache: Redis and BullMQ for asynchronous workflow and scheduled jobs.
- Validation: JSON Schema / Zod at trust boundaries; schema versions are explicit.
- Tests: Vitest for unit/integration, Playwright for end-to-end, contract tests for API and metadata.
- CI: GitHub Actions with install, format, lint, typecheck, unit tests, build and security checks.

Exact package versions are to be pinned in the first implementation PR and upgraded through reviewed dependency changes.

## 4. Core architectural rules

### 4.1 Metadata-driven application model

Application definitions are versioned documents. A published release references an immutable metadata snapshot and a renderer/runtime compatibility version. Metadata is validated at save, import, publish and runtime load boundaries.

Primary entities include Tenant, Workspace, User, Membership, Role, Permission, Application, ApplicationVersion, Page, ComponentInstance, DataSource, QueryDefinition, WorkflowDefinition, WorkflowRun, Deployment and AuditEvent.

### 4.2 Component registry

Each component descriptor declares:
- stable component type and version;
- property schema and defaults;
- child/slot constraints;
- events and action bindings;
- renderer implementation;
- accessibility requirements;
- permission-sensitive capabilities.

Unknown component types fail closed with a recoverable design/runtime error; they must not execute arbitrary code.

### 4.3 Data access

All database access flows through tenant-aware repositories and policy checks. User-provided values are parameters, never SQL fragments. SQL workspace access is isolated behind a privileged service with statement classification, timeouts, row/byte limits, read/write permissions and complete audit events. Credentials are stored in a secret manager or encrypted server-side store and are never embedded in exported metadata.

### 4.4 Authorization

The API derives tenant and actor context from a verified session/token. Every operation checks tenant membership and a scoped policy. UI visibility is not an authorization control. Cross-tenant access tests are mandatory for each new resource family.

### 4.5 Publishing

Draft metadata is mutable. Publishing validates dependencies, permissions, data-source references and component compatibility, then creates an immutable version. Promotion between environments records actor, source version, target and result.

### 4.6 Extension model

Plugins use signed/versioned manifests, declared capabilities, compatibility ranges and explicit installation approval. Third-party code must not run in the privileged control-plane process by default. Sandboxed execution and resource limits are required before enabling executable extensions.

## 5. Data model and tenancy

Every tenant-owned record carries tenant_id and uses tenant-scoped unique constraints and foreign keys where possible. Repository APIs require TenantContext. Database row-level security may be added as defense in depth, but application-level policy checks and tenant-aware queries remain mandatory. Platform-global records are explicitly marked and never mixed with tenant-owned tables.

## 6. API boundaries

- `/api/v1/platform/*` — platform administration.
- `/api/v1/tenants/*` — tenant/workspace management.
- `/api/v1/apps/*` — application metadata and lifecycle.
- `/api/v1/data/*` — data sources and governed queries.
- `/api/v1/workflows/*` — workflow definitions and runs.
- `/api/v1/runtime/*` — runtime bootstrap and execution APIs.

OpenAPI is generated from API contracts and checked in CI for breaking changes.

## 7. Observability and operations

Every request and job carries a correlation ID, tenant ID (where safe), actor ID and operation name. Logs redact credentials and sensitive values. Metrics include request latency, error rate, queue age, workflow retries, SQL duration and publish failures. Backup/restore, migration rollback and deployment rollback are documented before production readiness.

## 8. Quality gates

- Unit tests for domain rules, schema validators and component contracts.
- Integration tests against real PostgreSQL for migrations, transactions and tenant isolation.
- Contract tests for API and metadata version compatibility.
- Playwright flows for create app, design page, preview, publish and runtime use.
- Accessibility checks on studio and runtime critical paths.
- Security tests for authorization bypass, injection, SSRF, secret leakage and unsafe plugin execution.
