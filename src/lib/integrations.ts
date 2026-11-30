import { integrations } from "@/lib/control-plane";

export type IntegrationSnapshot = {
  id: string;
  name: string;
  state: "verified" | "configured" | "pending" | "attention";
  capabilities: string[];
  note: string;
};

export function getIntegrationSnapshots(): IntegrationSnapshot[] {
  const cloudflareReady = Boolean(process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN);
  const gitlabReady = Boolean(process.env.GITLAB_TOKEN && (process.env.GITLAB_PROJECT_ID || process.env.OKK_GITLAB_PROJECT_ID));
  return integrations.map((item) => {
    if (item.id === "cloudflare") return {
      id: item.id, name: item.name, state: cloudflareReady ? "configured" : "pending",
      capabilities: ["workers:scripts:read"],
      note: cloudflareReady ? "Credentials detected; live API access has not been verified" : "Read-only runtime credentials are not configured"
    };
    if (item.id === "gitlab") return {
      id: item.id, name: item.name, state: gitlabReady ? "configured" : "pending",
      capabilities: ["projects:read", "pipelines:read"],
      note: gitlabReady ? "Credentials detected; live API access has not been verified" : "Read-only runtime credentials are not configured"
    };
    return {
      id: item.id, name: item.name, state: "pending",
      capabilities: ["repositories:read", "branches:read", "pull_requests:read"],
      note: "Public repository metadata adapter is implemented; live health verification is pending"
    };
  });
}

export function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export function isSafeIdentifier(value: string) {
  return /^[a-zA-Z0-9_-]{1,100}$/.test(value);
}