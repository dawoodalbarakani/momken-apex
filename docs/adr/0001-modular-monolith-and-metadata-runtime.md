# ADR 0001: Modular Monolith and Metadata-Driven Runtime

- **Status:** Accepted baseline
- **Date:** 2026-12-29

## Context

Momken APEX spans authoring, runtime rendering, data access, security, workflows and developer tooling. Starting with independently deployed microservices would increase deployment and contract complexity before domain boundaries and load patterns are known. A low-code platform also needs portable, versioned application definitions that can be validated and rendered consistently.

## Decision

1. Start with a TypeScript monorepo and modular backend boundaries.
2. Keep studio, API and published runtime as distinct applications/packages with explicit contracts.
3. Model applications as versioned metadata; publish immutable snapshots.
4. Use PostgreSQL as the production system of record and Drizzle for schema/migrations.
5. Extract services only when measured scaling, security isolation or operational needs justify it.

## Consequences

- Faster end-to-end delivery and simpler local/CI orchestration.
- Domain boundaries and contracts must be enforced in code review to avoid a distributed monolith in one process.
- Runtime and authoring trust boundaries remain separate even if deployed together initially.
- Metadata schema migrations and compatibility tests become first-class release artifacts.

## Revisit when

A domain has independent scaling needs, distinct security/compliance requirements, or operational characteristics that justify service extraction.
