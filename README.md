<div align="center">
  <img src="public/brand/opeclax-logo-horizontal.svg" alt="OPECLAX" width="360" />
  <p><strong>The shared control plane for developer infrastructure.</strong></p>
  <p>Orchestrate managed projects · Govern integrations · Verify Preview releases</p>
  <p>
    <a href="https://github.com/zskbot/OPECLAX">Repository</a> ·
    <a href="https://github.com/zskbot/OPECLAX/tree/feat/control-plane-foundation-20261130">Development branch</a> ·
    <a href="https://github.com/zskbot/OPECLAX/pulls">Pull requests</a>
  </p>
</div>

---

## What is OPECLAX?

**OPECLAX is one central Control Plane for the user's connected developer ecosystem.** It coordinates managed applications, repositories, CI/CD systems, Cloudflare infrastructure and Preview verification through a shared operational surface.

OPECLAX is not a collection of unrelated admin dashboards. It is the shared control layer. **OKK is a managed project inside OPECLAX**, while each connected service keeps its own identity, credentials and least-privilege boundary.

### Product principles

- **One control plane:** one shared operations surface for all registered projects.
- **Preview first:** build and validate in Preview/staging before any separately authorized release.
- **Least privilege:** integrations request only the permissions required for their declared capability.
- **Deny by default:** privileged actions require an authenticated ADMIN, explicit approval and an allowed target.
- **Evidence, not assumptions:** show live API results and verification evidence; never fabricate inventory or connection status.
- **Auditable operations:** retain actor, target, requested action, policy decision and outcome.
- **Secret isolation:** credentials stay in encrypted runtime configuration and are never returned to browser clients.

## Brand assets

The brand is provided as editable, resolution-independent SVG assets.

| Asset | Path | Intended use |
| --- | --- | --- |
| Primary brand logo | `public/brand/opeclax-logo-horizontal.svg` | README, website header, presentations |
| Brand symbol | `public/brand/opeclax-symbol.svg` | Brand mark, compact header |
| App icon | `public/brand/opeclax-app-icon.svg` | App tile, pinned shortcut |
| Docs logo | `public/brand/opeclax-docs-logo.svg` | Documentation navigation |
| Pages logo | `public/brand/opeclax-pages-logo.svg` | Product / introduction pages |
| Favicon | `src/app/icon.svg` | Browser tab and app metadata |
| Social preview | `public/brand/opeclax-social-card.svg` | Repository and link preview artwork |

The visual system uses a near-black surface, fine graphite borders, a restrained cyan accent and a geometric orchestration mark. Do not redraw the logo with text-only approximations when the supplied SVG is available.

## Platform architecture

```mermaid
flowchart TB
  Owner[Workspace owner / ADMIN] --> CP[OPECLAX Control Plane]
  CP --> IAM[Identity & Access]
  CP --> Vault[Credential references]
  CP --> Audit[Audit & Security]
  CP --> GH[GitHub Repository Manager]
  CP --> GL[GitLab CI/CD Manager]
  CP --> CF[Cloudflare Manager]
  GH --> Projects[Managed Project Registry]
  GL --> Projects
  CF --> Preview[Preview Deployment Manager]
  Projects --> OKK[OKK]
  Projects --> Services[AIEngine · Provider Registry · Browser Adapters]
  Preview --> Verify[Preview Verification]
  Verify --> Audit
```

### Control modules

| Module | Responsibility | Current maturity |
| --- | --- | --- |
| Control Orchestrator | Coordinates approved operations across managed projects | Foundation |
| Identity & Access | Role-aware identity and authorization boundaries | Foundation / integration pending |
| Credential Vault | Secret references and encrypted runtime configuration | Planned |
| Cloudflare Manager | Account and Worker inventory; controlled infrastructure operations | Read-only adapter foundation |
| GitLab CI/CD Manager | Projects, pipelines, jobs and release evidence | Read-only adapter foundation |
| GitHub Repository Manager | Repositories, branches, pull requests and checks | Read-only foundation |
| Worker Deployment Manager | Preview-first Worker build and deployment | Planned |
| Preview Verification | Build, access, endpoint and smoke-test evidence | Planned |
| Audit & Security | Policy decisions, operation records and redacted diagnostics | Foundation |

## Managed projects

| Project | Role | Repository |
| --- | --- | --- |
| OPECLAX Control Plane | Central orchestration platform | [zskbot/OPECLAX](https://github.com/zskbot/OPECLAX) |
| OKK | Managed developer platform | [zskbot/okk.ai](https://github.com/zskbot/okk.ai) |
| AIEngine | Provider orchestration and controlled fallback | Source mapping pending |
| Provider Registry | Provider capabilities and availability | Source mapping pending |
| Browser & Adapter Checks | Browser adapter compatibility and health probes | Source mapping pending |

A project marked *source mapping pending* is a registry entry only. It is not evidence that a repository or deployment has been discovered.

## Technology stack

- **Application:** Next.js App Router, React 19, TypeScript
- **UI:** Lucide icons, custom responsive dark design system
- **Cloud runtime:** Cloudflare Workers via OpenNext
- **Worker tooling:** Wrangler
- **Source and review:** GitHub
- **CI/CD integration:** GitLab API adapter (read-only foundation)

## Getting started

### Requirements

- Node.js 20 or later (Node.js 22 is recommended for CI)
- npm
- Git

### Install and run locally

```bash
git clone https://github.com/zskbot/OPECLAX.git
cd OPECLAX
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment configuration

Create a local `.env.local` file. Never commit it.

```dotenv
# Cloudflare read-only inventory adapter
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_API_TOKEN=

# GitLab read-only pipeline adapter
GITLAB_BASE_URL=https://gitlab.com
# Existing OKK GitLab mirror project (huynhthuongg2505/okk)
OKK_GITLAB_PROJECT_ID=89591622
GITLAB_TOKEN=

# Privileged Preview operations remain disabled unless separately authorized.
OPECLAX_ALLOW_PREVIEW_OPERATIONS=false
```

Use credentials with read-only scopes for inventory and pipeline inspection. Do not paste tokens, cookies or private keys into issues, pull requests, chat, screenshots or logs. Production credentials must not be reused for local development.

### Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run typecheck` | Run TypeScript checks |
| `npm run lint` | Run ESLint |
| `npm run build` | Build the Next.js application |
| `npm run build:worker` | Build the OpenNext Cloudflare Worker bundle |
| `npm run preview:worker` | Run the local OpenNext Worker preview |
| `npm run preview:worker:remote` | Build and create/update the current branch's Cloudflare Worker Preview |
| GitHub Actions `Worker Preview` | Create/update the named feature-branch Preview on push, or manually dispatch with `PREVIEW` confirmation; then verify the Access login gate |

Run the checks before opening or updating a pull request:

```bash
npm run typecheck
npm run lint
npm run build
npm run build:worker
npm run preview:worker
# Remote branch Preview — run only after Preview access and credentials are verified
npm run preview:worker:remote
```

## Application routes and API

### Web pages

| Route | Purpose |
| --- | --- |
| `/` | Control Plane dashboard |
| `/about` | Product introduction, principles and architecture |
| `/docs` | Documentation home |
| `/docs/architecture` | Control Plane architecture and managed projects |
| `/docs/integrations` | Integration setup and least-privilege requirements |
| `/docs/preview` | Preview build, deployment and verification lifecycle |
| `/docs/security` | Identity, secrets, authorization and audit policy |

### API endpoints

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/api/health` | GET | Runtime health snapshot |
| `/api/projects` | GET | Managed project registry |
| `/api/integrations` | GET | Integration configuration/readiness summary |
| `/api/github/repositories` | GET | Public repository metadata for mapped projects |
| `/api/cloudflare/workers` | GET | Cloudflare Worker inventory (requires read-only credentials) |
| `/api/gitlab/pipelines` | GET | GitLab pipeline inventory (requires read-only credentials) |

A successful `/api/health` response confirms the health route is responding; it does **not** prove that every integration or privileged operation is available.

## Integration contracts

### GitHub

The current repository metadata adapter reads public repository information for mapped projects. Private repository access, write operations, branch protection changes and merges require a separately authorized adapter and explicit approval.

### Cloudflare

The inventory adapter calls the Cloudflare account Workers Scripts read endpoint. It requires an account ID and a token scoped to read-only Worker script inventory. It must not request DNS edit, Worker edit, zone edit or account-wide permissions for inventory.

### GitLab

The pipeline adapter reads the latest pipelines for the configured project. Use a project-scoped token with the minimum read permissions needed to inspect project and pipeline metadata. CI/CD variable values must never be read into dashboard responses.

An integration is **configured** only when the required environment variables exist. It is **verified** only after a live authenticated request succeeds. These states must remain distinct in the UI.

## Preview-first release workflow

Cloudflare Workers Previews use the `previews` block in `wrangler.jsonc` and require Wrangler 4.135.0 or later. The manual GitHub Actions workflow requires the repository variable `CLOUDFLARE_ACCOUNT_ID` and the secret `CLOUDFLARE_PREVIEW_API_TOKEN` (Workers Scripts Write, scoped to the intended account). It deploys only the selected non-main branch and verifies that unauthenticated requests are redirected by Cloudflare Access. This project uses `wrangler preview` for branch Previews; `preview_urls` is intentionally not used because it enables Version URLs, which use the Worker version's existing resources rather than an isolated branch Preview. See the [Workers Previews guide](https://developers.cloudflare.com/workers/previews/) and [workflow comparison](https://developers.cloudflare.com/workers/previews/compare-workflows/).

1. Open a focused feature branch; do not develop directly on `main`.
2. Run typecheck, lint, Next.js build and OpenNext Worker build.
3. Publish a Preview deployment only through an explicitly approved Preview workflow.
4. Preserve Cloudflare Access and the existing authentication boundary.
5. Verify the Preview deployment URL and record the HTTP status for health and required application endpoints.
6. Verify expected authorization behavior for protected endpoints; do not bypass ADMIN checks.
7. Record commit SHA, build result, deployment identifier, endpoint status and timestamp.
8. Stop before Production. Production promotion is a separate, explicit approval process and is outside the current scope.

### Preview verification checklist

- [ ] CI runner actually starts and executes workflow steps.
- [ ] The manual `Worker Preview` workflow is dispatched only from a non-main branch with explicit `PREVIEW` confirmation.
- [ ] TypeScript, lint and Next.js build pass.
- [ ] OpenNext Worker bundle builds successfully.
- [ ] Worker Preview URL availability is enabled only behind the existing All preview URLs Access application.
- [ ] Preview deployment is associated with the intended commit SHA.
- [ ] Cloudflare Access remains enabled.
- [ ] `/api/health` returns the expected application status.
- [ ] `/api/projects` returns the registered projects.
- [ ] Cloudflare and GitLab live adapter checks return real API evidence or a clear not-configured response.
- [ ] Protected operations reject unauthenticated and non-ADMIN requests.
- [ ] No Production, DNS, nameserver or domain settings were changed.

## Security and authorization

The policy engine uses deny-by-default behavior for privileged operations:

- Inventory reads are separate from writes.
- A privileged request requires an authenticated ADMIN identity.
- Explicit approval is required for privileged operations.
- Production targets are blocked by the current policy.
- DNS writes and destructive resource deletion are blocked.
- Preview operations remain disabled until the runtime policy and authenticated adapters are explicitly configured.

See [SECURITY.md](SECURITY.md) for vulnerability reporting and [CONTRIBUTING.md](CONTRIBUTING.md) for contribution rules.

## Current implementation status

This repository is an evolving Control Plane foundation, not yet a fully operational infrastructure manager.

- Dashboard, managed-project registry, baseline API routes and deny-by-default policy are present.
- GitHub public repository metadata is readable.
- Cloudflare and GitLab have read-only adapter foundations; live access is not considered verified until credentials and real API responses are tested.
- Cloudflare Worker Preview URL availability is enabled for `opeclax` and protected by the existing `All preview URLs` Cloudflare Access application.
- The branch Preview command is configured, but no OPECLAX branch Preview deployment has been created or verified yet.
- No Production deployment is implied by a successful source commit or CI workflow registration.

**CI runner note:** a GitHub Actions job that terminates with `runner_id: 0` and no executed steps has not run the build. This is a runner allocation / Actions execution issue, not a passing or failing application build. Resolve runner availability before reporting build verification.

## Project governance

- Do not commit secrets or local environment files.
- Do not weaken authentication, Cloudflare Access or ADMIN authorization to make a smoke test pass.
- Do not change DNS, nameservers, custom domains or Production resources without separate explicit authorization.
- Do not merge a Draft pull request as part of automated implementation.
- Do not report a deployment or integration as successful without a real status or API response.

## License

The repository's license file is the authoritative source for reuse and distribution terms. If no license is present, all rights remain reserved by the copyright holder.
