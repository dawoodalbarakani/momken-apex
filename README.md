# Momken APEX

**An independent enterprise low-code application platform.**

Momken APEX aims to make enterprise application delivery accessible through a metadata-driven visual builder, a secure application runtime, reusable UI components, data services, workflow automation and developer tooling.

> This is an independent implementation. It is not affiliated with, endorsed by, or a reproduction of Oracle APEX. Product names are used only to describe the broad capability class being targeted. No Oracle source code, proprietary assets or undocumented interfaces are used.

## Product goals

- Build responsive business applications with a visual page designer and reusable components.
- Model applications as versioned, portable metadata and render them through a secure runtime.
- Connect applications to PostgreSQL first, with governed REST data sources and future adapter interfaces.
- Provide forms, reports, grids, charts, navigation, dynamic behavior and reusable shared components.
- Add workflow, approvals, scheduled automation, authentication, authorization, tenant isolation and auditability.
- Support source control, import/export, CLI, extension points and AI-assisted authoring.
- Deliver Arabic RTL and English experiences with accessible, mobile-first UI.

## Repository status

This repository is in its foundation phase. The roadmap targets broad functional coverage over sequential, test-driven releases. No feature should be described as production-ready until its acceptance tests and security review pass.

## Architecture at a glance

- **Studio:** Next.js, React, TypeScript and shadcn/ui v4.
- **Control plane:** TypeScript modular backend with explicit domain boundaries.
- **Runtime:** metadata-driven page and component rendering, isolated from authoring privileges.
- **Persistence:** PostgreSQL with Drizzle migrations; Redis/BullMQ for asynchronous jobs where needed.
- **Contracts:** versioned JSON schemas for applications, pages, components, actions, data sources and workflows.
- **Quality:** unit, integration, contract, accessibility, security and Playwright end-to-end tests.

See [Product Requirements](docs/PRD.md), [Architecture](docs/ARCHITECTURE.md), [Roadmap](docs/ROADMAP.md), [Capability Matrix](docs/APEX-CAPABILITY-MATRIX.md) and [Security](docs/SECURITY.md).

## Development principles

1. Metadata is versioned, validated and portable.
2. Tenant isolation and authorization are enforced server-side, not by UI conventions.
3. SQL and expressions are parameterized, permission-scoped and audited.
4. Plugins run with explicit capabilities and least privilege.
5. Every milestone ships a working vertical slice with tests and documentation.
6. No compatibility claim is made without a documented test matrix.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Security issues must follow [SECURITY.md](docs/SECURITY.md).

## License

Apache License 2.0. See [LICENSE](LICENSE).
