# Momken APEX — Capability Coverage Matrix

**Purpose:** Track broad functional coverage against publicly documented enterprise low-code platform capabilities. This is a requirements reference, not a claim of Oracle compatibility. Momken APEX uses original code, metadata contracts, UX and assets.

Legend: `Planned` = in the roadmap; `In progress` = currently being implemented; `Verified` = acceptance tests and evidence exist. No capability is considered complete based only on a UI mock or documentation.

| Capability domain | Target capability | Momken implementation | Milestone | Initial status |
|---|---|---|---:|---|
| Platform | Tenant and workspace administration | Tenant/workspace control plane | 2 | Planned |
| Platform | User, team and role administration | Identity and membership services | 2 | Planned |
| Platform | Application catalog and lifecycle | Application registry and versioning | 2–3 | Planned |
| Platform | Environments and promotion | Immutable release promotion | 10 | Planned |
| Builder | Visual application creation | Application wizard and templates | 4–5 | Planned |
| Builder | Page designer | Canvas, outline, palette and property inspector | 5 | Planned |
| Builder | Responsive layout design | Grid, containers and breakpoint preview | 5 | Planned |
| Builder | Navigation and page routing | Declarative navigation and route metadata | 5–6 | Planned |
| Builder | Reusable page templates | Versioned page templates | 8 | Planned |
| Builder | Shared application components | Shared component registry | 8 | Planned |
| Builder | Declarative page behavior | Dynamic actions and event bindings | 8 | Planned |
| Runtime | Metadata-driven rendering | Versioned runtime renderer | 6 | Planned |
| Runtime | Draft preview and published runtime | Isolated draft and immutable published versions | 6 | Planned |
| Runtime | Error handling and diagnostics | Runtime boundaries and traceable errors | 6 | Planned |
| UI | Forms and field controls | Schema-driven forms, validation and CRUD | 7–8 | Planned |
| UI | Interactive data reports | Server-side filtering, sorting, pagination and saved views | 8 | Planned |
| UI | Editable data grids | Transactional editing, selection and bulk operations | 8 | Planned |
| UI | Charts and dashboards | Accessible charts with tabular alternatives | 8 | Planned |
| UI | Lists, cards, tabs and dialogs | Component library and theme tokens | 4, 8 | Planned |
| UI | Lookup values and reusable lists | LOV service and shared data definitions | 8 | Planned |
| Data | PostgreSQL schema/object browser | Tenant-aware database explorer | 7 | Planned |
| Data | SQL workspace | Governed SQL editor/execution service | 7 | Planned |
| Data | Query builder | Typed query definition and parameter binding | 7 | Planned |
| Data | REST data sources | Governed REST connectors and secret references | 7 | Planned |
| Data | Data import/export | Validated tabular import/export pipeline | 7, 11 | Planned |
| Data | Transactions and relationships | Repository layer and relation-aware forms | 7 | Planned |
| Security | Authentication schemes | Password/session and OIDC-ready adapters | 2, 10 | Planned |
| Security | Authorization schemes | Server-side RBAC and policy evaluation | 2 | Planned |
| Security | Row/data access policies | Tenant- and record-scoped access policies | 2, 7 | Planned |
| Security | Audit trail | Append-only audit event pipeline and viewer | 2, 10 | Planned |
| Security | Secret and credential management | Encrypted server-side secret references | 7, 10 | Planned |
| Workflow | Visual workflow authoring | Versioned workflow designer | 9 | Planned |
| Workflow | Human tasks and approvals | Task assignment and approval state machine | 9 | Planned |
| Workflow | Scheduled automations | Scheduler, triggers and job queue | 9 | Planned |
| Workflow | Retries and execution history | Idempotent workers and dead-letter handling | 9 | Planned |
| Integration | REST API exposure | Versioned API and OpenAPI contracts | 1, 7, 10 | Planned |
| Integration | External service integration | Adapter framework and managed credentials | 7, 11 | Planned |
| Developer | Application export/import | Signed/versioned portable application package | 11 | Planned |
| Developer | CLI | Validate, package, export, import and promote | 11 | Planned |
| Developer | Git-based development | Metadata diff, branch and promotion workflow | 11 | Planned |
| Developer | Plugin/extension ecosystem | Manifest, compatibility and capability grants | 11 | Planned |
| Developer | SDK and component authoring | Typed public extension SDK | 11 | Planned |
| AI | Natural-language application generation | AI-assisted metadata generation with schema validation | 11 | Planned |
| AI | Explain/debug application metadata | Permission-aware assistant with audit and human review | 11 | Planned |
| Enterprise | Localization and RTL | Arabic RTL and English LTR | 4 | Planned |
| Enterprise | Accessibility | WCAG 2.2 AA target for critical flows | 4–8, 12 | Planned |
| Enterprise | Observability and operations | Metrics, traces, logs, backup and recovery | 10, 12 | Planned |
| Enterprise | Performance and scale | Load budgets, pagination and caching | 7–12 | Planned |

## Release gates

1. Every row must have an owner issue and acceptance tests before implementation begins.
2. `Verified` requires automated evidence, including negative authorization tests where relevant.
3. Any unsupported or intentionally deferred capability remains visible; do not imply full parity prematurely.
4. Oracle-specific PL/SQL behavior, proprietary runtime semantics or undocumented APIs are outside the default compatibility promise. Any migration bridge requires its own scope, tests and legal review.
