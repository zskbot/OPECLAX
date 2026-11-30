# Contributing to OPECLAX

Thank you for helping improve OPECLAX. The project is the shared Control Plane for managed developer infrastructure; contributions should strengthen this single platform rather than introduce a parallel administration system.

## Before opening a change

1. Read [README.md](README.md) and [SECURITY.md](SECURITY.md).
2. Use a focused feature or fix branch. Do not commit directly to \`main\`.
3. Confirm the change belongs to the OPECLAX Control Plane or a managed-project integration.
4. Keep the diff scoped and document any new environment variables or permissions.

## Local validation

Use Node.js 20 or later (22 recommended).

\`\`\`bash
npm install
npm run typecheck
npm run lint
npm run build
npm run build:worker
\`\`\`

If a command cannot be run, state that clearly in the pull request. Do not report unexecuted checks as passing.

## Architecture and adapter rules

- Keep integrations behind isolated adapters and normalized response contracts.
- Separate configured credentials from verified live connectivity.
- Prefer read-only scopes for inventory and pipeline inspection.
- Never return secret values to browser clients.
- Keep ADMIN checks on the server for privileged operations.
- Deny by default when identity, scope, approval or target environment is uncertain.
- Record audit evidence for privileged operations.
- Do not invent project mappings, infrastructure inventory or deployment status.

## Deployment safety

- Preview/staging first.
- Do not change Production, DNS, nameservers, custom domains, Cloudflare Access or authentication settings without separate explicit approval.
- Do not merge Draft pull requests automatically.
- Do not weaken security controls to make CI smoke tests pass.

## Pull request checklist

- [ ] The purpose and scope are clear.
- [ ] No secrets, cookies or private credentials are included.
- [ ] Authorization and least-privilege boundaries are preserved.
- [ ] Typecheck, lint and build results are accurately reported.
- [ ] Preview evidence is linked when a Preview deployment exists.
- [ ] Documentation is updated for user-facing or operational changes.
