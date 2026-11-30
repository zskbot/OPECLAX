export type IntegrationState = "connected" | "pending" | "not_configured" | "attention";
export type ManagedProject = {
  id: string; name: string; description: string; repository: string;
  kind: "platform" | "application" | "service";
  state: "registered" | "source_mapped" | "pending";
  environment: "preview_only" | "staging" | "not_deployed";
};
export const managedProjects: ManagedProject[] = [
  {id:"opeclax-core",name:"OPECLAX Control Plane",description:"Central orchestration, access boundaries, integrations and audit trail.",repository:"zskbot/OPECLAX",kind:"platform",state:"source_mapped",environment:"not_deployed"},
  {id:"okk",name:"OKK",description:"Managed developer platform, documentation and Worker services.",repository:"zskbot/okk.ai",kind:"application",state:"source_mapped",environment:"preview_only"},
  {id:"ai-engine",name:"AIEngine",description:"Provider orchestration, runtime selection and controlled fallback.",repository:"source_pending",kind:"service",state:"pending",environment:"not_deployed"},
  {id:"provider-registry",name:"Provider Registry",description:"Provider capabilities, availability and adapter contract registry.",repository:"source_pending",kind:"service",state:"pending",environment:"not_deployed"},
  {id:"browser-adapters",name:"Browser & Adapter Checks",description:"Browser automation adapters, compatibility checks and health probes.",repository:"source_pending",kind:"service",state:"pending",environment:"not_deployed"}
];
export const controlModules = [
  {id:"orchestrator",name:"Control Orchestrator",description:"Coordinates approved operations across managed projects.",state:"foundation"},
  {id:"identity",name:"Identity & Access",description:"Role-aware access boundaries and explicit authorization checks.",state:"planned"},
  {id:"vault",name:"Credential Vault",description:"Secret references and encrypted runtime configuration; secret values never enter the UI.",state:"planned"},
  {id:"cloudflare",name:"Cloudflare Manager",description:"Account inventory, Workers, DNS and zone operations behind least-privilege adapters.",state:"planned"},
  {id:"gitlab",name:"GitLab CI/CD Manager",description:"Pipelines, jobs, protected variables metadata and deployment evidence.",state:"planned"},
  {id:"github",name:"GitHub Repository Manager",description:"Repository mapping, branches, pull requests and checks.",state:"foundation"},
  {id:"deployments",name:"Worker Deployment Manager",description:"Preview-first Worker build and deployment orchestration.",state:"planned"},
  {id:"verification",name:"Preview Verification",description:"Build, smoke-test, access and endpoint verification before promotion.",state:"planned"},
  {id:"audit",name:"Audit & Security",description:"Append-only operation records, policy checks and redacted diagnostics.",state:"planned"}
] as const;
export const integrations: {id:string;name:string;detail:string;state:IntegrationState}[] = [
  {id:"cloudflare",name:"Cloudflare",detail:"Workers · Access · DNS · account inventory",state:"pending"},
  {id:"github",name:"GitHub",detail:"Repositories · branches · pull requests · checks",state:"connected"},
  {id:"gitlab",name:"GitLab",detail:"Projects · pipelines · jobs · CI/CD",state:"pending"}
];
export const runtimePolicy = {
  deploymentTarget:"Preview / staging only",
  productionPromotion:"Disabled until separately approved",
  authorization:"Deny by default for privileged operations",
  secrets:"Encrypted runtime secrets; never return secret values",
  audit:"Record actor, target, operation, decision and outcome",
  infrastructureChanges:"No DNS, nameserver or production changes by default"
} as const;
export function getHealthSnapshot() {
  return {status:"ok",service:"opeclax-control-plane",version:"0.1.0",timestamp:new Date().toISOString(),capabilities:{dashboard:"available",projectRegistry:"available",privilegedOperations:"disabled_until_authorized_adapters_are_configured"}};
}