import { integrations } from "@/lib/control-plane";

export type IntegrationSnapshot = {
  id: string;
  name: string;
  state: "connected" | "pending";
  capabilities: string[];
  note: string;
};

export function getIntegrationSnapshots(): IntegrationSnapshot[] {
  const cloudflareReady = Boolean(process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN);
  const gitlabReady = Boolean(process.env.GITLAB_TOKEN && (process.env.GITLAB_PROJECT_ID || process.env.OKK_GITLAB_PROJECT_ID));
  return integrations.map((item) => {
    if (item.id === "cloudflare") return {
      id: item.id, name: item.name, state: cloudflareReady ? "connected" : "pending",
      capabilities: ["workers:scripts:read"], note: cloudflareReady ? "Credentials configured; scope and API access still require verification" : "Read-only runtime credentials are not configured"
    };
    if (item.id === "gitlab") return {
      id: item.id, name: item.name, state: gitlabReady ? "connected" : "pending",
      capabilities: ["projects:read", "pipelines:read"], note: gitlabReady ? "Credentials configured; API access still requires verification" : "Read-only runtime credentials are not configured"
    };
    return {
      id: item.id, name: item.name, state: "connected",
      capabilities: ["repositories:read", "branches:read", "pull_requests:read"],
      note: "Public repository metadata is accessible"
    };
  });
}

export function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export function isSafeIdentifier(value: string) {
  return /^[a-zA-Z0-9_-]{1,100}$/.test(value);
}