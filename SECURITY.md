# Security Policy

## Supported scope

OPECLAX is under active development. Report suspected vulnerabilities privately to the repository owner rather than publishing exploit details in an issue.

## Security boundaries

- Privileged operations must deny by default.
- Read-only inventory and write-capable operations must use separate authorization scopes.
- Credentials must be stored as encrypted runtime secrets and must never be returned to browser clients.
- Logs and error messages must redact authorization headers, cookies, tokens and sensitive query parameters.
- Preview access controls must remain enabled; never make a protected Preview public to simplify CI.
- Production promotion, DNS changes, nameserver changes and destructive operations require separate explicit approval.
- Every privileged operation must produce an auditable record.

## Reporting

Include the affected component, impact, reproduction steps and a suggested mitigation. Do not include live credentials or personal data in reports.
