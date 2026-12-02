import { NextResponse } from "next/server";
import { getHealthSnapshot } from "@/lib/control-plane";
export const dynamic = "force-dynamic";
export function GET() {
  return NextResponse.json(getHealthSnapshot(), {headers:{"Cache-Control":"no-store"}});
}