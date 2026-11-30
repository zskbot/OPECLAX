export type OperationScope =
  | "inventory:read"
  | "project:write"
  | "integration:write"
  | "preview:deploy"
  | "production:deploy"
  | "dns:write"
  | "resource:delete";

export type PolicyActor = { role?: string | null; subject?: string | null };
export type PolicyRequest = {
  scope: OperationScope;
  actor?: PolicyActor | null;
  explicitApproval?: boolean;
  targetEnvironment?: "preview" | "staging" | "production";
};
export type PolicyDecision = {
  allowed: boolean;
  reason: string;
  policyVersion: "2026-11";
};

export function evaluateOperationPolicy(request: PolicyRequest): PolicyDecision {
  if (request.scope === "inventory:read") {
    return { allowed: true, reason: "Read-only inventory access.", policyVersion: "2026-11" };
  }
  if (!request.actor?.subject || request.actor.role !== "ADMIN") {
    return { allowed: false, reason: "An authenticated ADMIN identity is required.", policyVersion: "2026-11" };
  }
  if (request.scope === "production:deploy") {
    return { allowed: false, reason: "Production promotion is disabled by the current environment policy.", policyVersion: "2026-11" };
  }
  if (request.scope === "dns:write" || request.scope === "resource:delete") {
    return { allowed: false, reason: "DNS and destructive operations are outside the enabled policy scope.", policyVersion: "2026-11" };
  }
  if (request.targetEnvironment === "production") {
    return { allowed: false, reason: "Production targets are blocked.", policyVersion: "2026-11" };
  }
  if (!request.explicitApproval) {
    return { allowed: false, reason: "Explicit approval is required for privileged operations.", policyVersion: "2026-11" };
  }
  if (process.env.OPECLAX_ALLOW_PREVIEW_OPERATIONS !== "true") {
    return { allowed: false, reason: "Preview operations are not enabled in runtime configuration.", policyVersion: "2026-11" };
  }
  return { allowed: true, reason: "ADMIN authorization, explicit approval and Preview policy checks passed.", policyVersion: "2026-11" };
}
