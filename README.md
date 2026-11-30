# OPECLAX — Control Plane

OPECLAX is the central control plane for coordinating managed developer infrastructure and applications. It provides one shared orchestration layer rather than a separate administration system for every project.

## Current direction

- One control plane: OPECLAX owns the shared operational surface.
- Managed projects: OKK is registered as an integrated project alongside OPECLAX services.
- Preview first: build and verification workflows target Preview or staging.
- Least privilege: privileged operations remain disabled until authenticated adapters and authorization policies are configured.
- Auditable operations: write operations must record actor, target, policy decision and outcome.
- No secret exposure: credentials belong in encrypted runtime secrets, never in source code or UI responses.

## Platform modules

| Module | Responsibility |
| --- | --- |
| Control Orchestrator | Coordinates approved actions across managed projects |
| Identity & Access | Identity, roles and authorization boundaries |
| Credential Vault | Secret references and encrypted runtime configuration |
| Cloudflare Manager | Workers, Access, zones and infrastructure inventory |
| GitLab CI/CD Manager | Pipelines, jobs and CI/CD evidence |
| GitHub Repository Manager | Repository mapping, branches, pull requests and checks |
| Worker Deployment Manager | Preview-first Worker build and deployment |
| Preview Verification | Build, endpoint, access and smoke-test evidence |
| Audit & Security | Policy checks, operation records and redacted diagnostics |

## Managed projects

- zskbot/OPECLAX — central control plane
- zskbot/okk.ai — managed developer platform
- AIEngine, Provider Registry, and Browser & Adapter Checks — service registrations awaiting confirmed source mappings

## Stack

- Next.js App Router
- React and TypeScript
- OpenNext for Cloudflare Workers
- Wrangler for local and Preview workflows

## Development

Requirements: Node.js 20 or later.

    npm install
    npm run dev

## Verification

    npm run typecheck
    npm run lint
    npm run build
    npm run build:worker
    npm run preview:worker

The health endpoint is /api/health. The read-only project registry is /api/projects.

## Deployment policy

This repository does not automatically deploy to Production. Worker deployment must be performed through an explicitly approved Preview/staging workflow. Do not attach domains, alter DNS/nameservers, or promote a deployment to Production as part of routine CI.

## Integration status

GitHub repository access is available to the connected workspace. Cloudflare and GitLab adapters are represented in the UI but are not yet wired to live credentials or privileged APIs. Their pending state is intentional; the dashboard must not invent infrastructure inventory or report simulated connectivity.

## Security

See SECURITY.md. Never commit tokens, cookies, private keys, or environment files.
