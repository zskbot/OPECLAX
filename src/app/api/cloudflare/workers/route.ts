import { NextResponse } from "next/server";
import { jsonError } from "@/lib/integrations";
export const dynamic = "force-dynamic";

export async function GET() {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!accountId || !token) return jsonError("Cloudflare read-only integration is not configured.", 503);
  if (!/^[a-f0-9]{32}$/i.test(accountId)) return jsonError("Cloudflare account configuration is invalid.", 503);

  try {
    const response = await fetch("https://api.cloudflare.com/client/v4/accounts/" + accountId + "/workers/scripts", {
      method: "GET",
      headers: { Authorization: "Bearer " + token, Accept: "application/json" },
      cache: "no-store"
    });
    if (!response.ok) return jsonError("Cloudflare inventory request failed with status " + response.status + ".", 502);
    const payload = await response.json() as { success?: boolean; result?: Array<{ id?: string; created_on?: string; modified_on?: string; etag?: string }> };
    if (!payload.success || !Array.isArray(payload.result)) return jsonError("Cloudflare returned an invalid inventory response.", 502);
    const items = payload.result.map((worker) => ({
      name: typeof worker.id === "string" ? worker.id : "unknown",
      createdOn: worker.created_on ?? null,
      modifiedOn: worker.modified_on ?? null
    }));
    return NextResponse.json({ items, total: items.length, source: "cloudflare-api", access: "read-only" }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return jsonError("Cloudflare inventory is temporarily unavailable.", 502);
  }
}