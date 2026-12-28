# Security Policy

## Supported security reporting

Please do not report exploitable vulnerabilities in public issues. Use GitHub's private vulnerability reporting for this repository when enabled, or contact the maintainers through the security contact published in the repository profile.

## Security requirements

- Never commit credentials, tokens, private keys, customer data or production dumps.
- Tenant identity must be established by trusted server-side authentication and checked on every tenant-owned operation.
- SQL values must be parameterized. SQL workspace operations require scoped privileges, statement controls, execution limits and audit logging.
- Secrets must be stored outside application metadata and redacted from logs, exports and error responses.
- Plugins and user-authored expressions must not execute with control-plane privileges.
- Authentication, authorization, publishing, SQL execution, workflow actions and administrative changes must produce auditable events.
- Security-sensitive changes require negative tests, including cross-tenant and privilege-escalation cases.

## Vulnerability response

Reports should include affected version/commit, impact, reproduction steps and any suggested mitigation. Maintainers will triage, coordinate a fix and publish an advisory when appropriate. Do not include real secrets or personal data in reports.
