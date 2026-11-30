import { NextResponse } from "next/server";
import { managedProjects } from "@/lib/control-plane";
export const dynamic = "force-dynamic";

export async function GET() {
  const repositories = Array.from(new Set(managedProjects.map((project) => project.repository).filter((name) => name !== "source_pending")));
  const results = await Promise.all(repositories.map(async (fullName) => {
    const response = await fetch("https://api.github.com/repos/" + fullName, {
      headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      cache: "no-store"
    });
    if (!response.ok) return { repository: fullName, state: "unavailable", status: response.status };
    const data = await response.json() as { full_name?: string; default_branch?: string; html_url?: string; private?: boolean; archived?: boolean; updated_at?: string };
    return {
      repository: data.full_name ?? fullName,
      state: "available",
      defaultBranch: data.default_branch ?? null,
      url: data.html_url ?? null,
      visibility: data.private ? "private" : "public",
      archived: data.archived ?? false,
      updatedAt: data.updated_at ?? null
    };
  }));
  return NextResponse.json({ items: results, total: results.length }, { headers: { "Cache-Control": "no-store" } });
}