import { NextResponse } from "next/server";
import { managedProjects } from "@/lib/control-plane";
export const dynamic = "force-dynamic";
export function GET() {
  return NextResponse.json({items:managedProjects,total:managedProjects.length},{headers:{"Cache-Control":"no-store"}});
}