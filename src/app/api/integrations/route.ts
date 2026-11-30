import { NextResponse } from "next/server";
import { getIntegrationSnapshots } from "@/lib/integrations";
export const dynamic = "force-dynamic";
export function GET() {
  const items = getIntegrationSnapshots();
  return NextResponse.json({ items, total: items.length }, { headers: { "Cache-Control": "no-store" } });
}