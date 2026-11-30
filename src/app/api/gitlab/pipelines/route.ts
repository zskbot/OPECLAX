import { NextResponse } from "next/server";
import { jsonError, isSafeIdentifier } from "@/lib/integrations";
export const dynamic = "force-dynamic";

export async function GET() {
  const token = process.env.GITLAB_TOKEN;
  const projectId = process.env.GITLAB_PROJECT_ID || process.env.OKK_GITLAB_PROJECT_ID;
  const baseUrl = process.env.GITLAB_BASE_URL || "https://gitlab.com";
  if (!token || !projectId) return jsonError("GitLab read-only integration is not configured.", 503);
  if (!isSafeIdentifier(projectId)) return jsonError("GitLab project identifier is invalid.", 503);
  let base: URL;
  try { base = new URL(baseUrl); } catch { return jsonError("GitLab base URL is invalid.", 503); }
  if (base.protocol !== "https:") return jsonError("GitLab base URL must use HTTPS.", 503);

  try {
    const endpoint = new URL("/api/v4/projects/" + encodeURIComponent(projectId) + "/pipelines?per_page=10", base);
    const response = await fetch(endpoint, {
      headers: { "PRIVATE-TOKEN": token, Accept: "application/json" },
      cache: "no-store"
    });
    if (!response.ok) return jsonError("GitLab pipeline request failed with status " + response.status + ".", 502);
    const data = await response.json() as Array<{ id: number; status: string; ref: string; sha: string; web_url: string; created_at: string; updated_at: string }>;
    if (!Array.isArray(data)) return jsonError("GitLab returned an invalid pipeline response.", 502);
    const items = data.map((pipeline) => ({
      id: pipeline.id, status: pipeline.status, ref: pipeline.ref,
      commit: pipeline.sha, url: pipeline.web_url,
      createdAt: pipeline.created_at, updatedAt: pipeline.updated_at
    }));
    return NextResponse.json({ items, total: items.length, source: "gitlab-api", access: "read-only" }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return jsonError("GitLab pipeline inventory is temporarily unavailable.", 502);
  }
}