import Link from "next/link";
import { Activity, ArrowDownRight, ArrowUpRight, Boxes, Cable, CheckCircle2, Cloud, Code2, Command, Database, ExternalLink, Fingerprint, GitBranch, Github, Gauge, KeyRound, Layers3, LockKeyhole, Menu, Radio, ShieldCheck, Workflow } from "lucide-react";
import { controlModules, managedProjects, runtimePolicy } from "@/lib/control-plane";
import { getIntegrationSnapshots } from "@/lib/integrations";
function Status({children,tone="muted"}:{children:React.ReactNode;tone?:"muted"|"green"|"amber"}) {
  return <span className={"status status--"+tone}><i />{children}</span>;
}
const groups = [
  {label:"CONTROL",items:[["overview","Overview",Gauge],["projects","Managed projects",Boxes],["orchestration","Orchestration",Workflow]]},
  {label:"INTEGRATIONS",items:[["integrations","Integrations",Cable],["deployments","Deployments",Cloud],["repositories","Repositories",Github]]},
  {label:"GOVERNANCE",items:[["access","Identity & access",Fingerprint],["security","Security policy",ShieldCheck],["audit","Audit trail",Activity]]}
] as const;
export default function Home() {
  const integrationItems = getIntegrationSnapshots();
  const verifiedCount = integrationItems.filter((item) => item.state === "verified").length;
  const configuredCount = integrationItems.filter((item) => item.state === "configured").length;
  return <main className="shell">
    <aside className="sidebar">
      <a className="brand" href="#overview" aria-label="OPECLAX home"><span className="brand-mark"><Command size={19}/></span><span className="brand-copy"><b>OPECLAX</b><small>CONTROL PLANE</small></span></a>
      <div className="workspace-switch"><span className="workspace-icon">O</span><span><b>Personal workspace</b><small>Central operations</small></span><ArrowDownRight size={14}/></div>
      <nav className="side-nav" aria-label="Main navigation">{groups.map(group=><div className="nav-group" key={group.label}><p>{group.label}</p>{group.items.map(([id,label,Icon])=><a href={"#"+id} key={id} className={id==="overview"?"nav-link active":"nav-link"}><Icon size={16}/>{label}</a>)}</div>)}</nav>
      <div className="sidebar-bottom"><div className="environment-label"><span className="pulse"/> PREVIEW-FIRST MODE</div><div className="profile"><div className="avatar">Z</div><span><b>Workspace owner</b><small>Administrator</small></span><span className="profile-dots">···</span></div></div>
    </aside>
    <section className="main-panel" id="overview">
      <header className="topbar"><details className="mobile-menu"><summary aria-label="Open navigation"><Menu size={18}/></summary><div className="mobile-menu-panel"><div className="mobile-menu-title">OPECLAX / NAVIGATION</div>{groups.map(group=><div className="mobile-nav-group" key={group.label}><p>{group.label}</p>{group.items.map(([id,label,Icon])=><a href={"#"+id} key={id}><Icon size={16}/>{label}</a>)}</div>)}</div></details><div className="breadcrumbs"><span>Workspace</span><b>/</b><strong>Overview</strong></div><div className="top-actions"><Link className="top-text-link" href="/docs">Docs</Link><a className="top-text-link" href="/about">About</a><span className="system-state"><i/> Control plane foundation</span><a className="icon-button" href="https://github.com/zskbot/OPECLAX" target="_blank" rel="noreferrer" aria-label="Open GitHub repository"><Github size={17}/></a></div></header>
      <div className="content">
        <section className="page-heading"><div><div className="eyebrow">CENTRAL OPERATIONS / HOME</div><h1>Control plane overview</h1><p>One place to observe, coordinate and verify your connected developer infrastructure.</p></div><div className="heading-meta"><span className="meta-label">ENVIRONMENT</span><Status tone="amber">PREVIEW ONLY</Status></div></section>
        <section className="metrics" aria-label="Platform summary">
          <article className="metric-card"><div className="metric-top"><span>MANAGED PROJECTS</span><Boxes size={16}/></div><strong>{String(managedProjects.length).padStart(2,"0")}</strong><small><span className="metric-neutral">02 source mappings</span> · 03 pending</small></article>
          <article className="metric-card"><div className="metric-top"><span>INTEGRATIONS</span><Cable size={16}/></div><strong>{String(verifiedCount).padStart(2,"0")}<span className="metric-divider">/</span>{String(integrationItems.length).padStart(2,"0")}</strong><small>{configuredCount} configured · {integrationItems.length-verifiedCount-configuredCount} pending verification</small></article>
          <article className="metric-card"><div className="metric-top"><span>ACTIVE DEPLOYMENTS</span><Cloud size={16}/></div><strong>00</strong><small>No deployment initiated from this branch</small></article>
          <article className="metric-card"><div className="metric-top"><span>POLICY VIOLATIONS</span><ShieldCheck size={16}/></div><strong>00</strong><small>Privileged actions are not enabled</small></article>
        </section>
        <section className="section-block" id="projects"><div className="section-heading"><div><div className="eyebrow">RESOURCE INVENTORY</div><h2>Managed projects</h2><p>Applications and services governed by this control plane.</p></div><a className="text-link" href="https://github.com/zskbot/OPECLAX/tree/feat/control-plane-foundation-20261130" target="_blank" rel="noreferrer">View source <ExternalLink size={13}/></a></div>
          <div className="project-table" id="repositories"><div className="table-head"><span>PROJECT</span><span>TYPE</span><span>REPOSITORY</span><span>STATE</span><span>ENVIRONMENT</span></div>
            {managedProjects.map(project=><div className="project-row" key={project.id}><div className="project-name"><span className="project-icon">{project.kind==="platform"?<Layers3 size={17}/>:project.kind==="application"?<Code2 size={17}/>:<Radio size={17}/>}</span><span><b>{project.name}</b><small>{project.description}</small></span></div><span className="table-type">{project.kind}</span><span className="repo-name"><GitBranch size={13}/>{project.repository}</span><span><Status tone={project.state==="source_mapped"?"green":"amber"}>{project.state==="source_mapped"?"Source mapped":"Pending"}</Status></span><span className="environment-cell">{project.environment.replaceAll("_"," ")}</span></div>)}
          </div>
        </section>
        <div className="two-column">
          <section className="section-block" id="integrations"><div className="section-heading compact"><div><div className="eyebrow">CONNECTIONS</div><h2>Integrations</h2></div><a className="text-link" href="#security">Policies <ArrowUpRight size={13}/></a></div><div className="integration-list">
            {integrationItems.map(item=><div className="integration-row" key={item.id}><span className={"integration-icon integration-icon--"+item.id}>{item.id==="cloudflare"?<Cloud size={18}/>:item.id==="github"?<Github size={18}/>:<GitBranch size={18}/>}</span><span className="integration-copy"><b>{item.name}</b><small>{item.note}</small></span><Status tone={item.state==="verified"?"green":item.state==="configured"?"amber":"muted"}>{item.state==="verified"?"Verified":item.state==="configured"?"Configured · verify":"Pending verification"}</Status></div>)}
          </div></section>
          <section className="section-block" id="deployments"><div className="section-heading compact"><div><div className="eyebrow">RELEASE CONTROL</div><h2>Deployment posture</h2></div><Status tone="amber">Restricted</Status></div>
            <div className="deployment-callout"><div className="deploy-icon"><LockKeyhole size={18}/></div><div><b>Production promotion is disabled</b><p>Branch Preview URLs are enabled behind Cloudflare Access. The branch deployment is still pending build verification; no Production deployment is triggered.</p></div></div>
            <div className="deployment-facts"><div><span>Default target</span><b>Preview / staging</b></div><div><span>Production</span><b className="text-amber">Approval required</b></div><div><span>DNS / domains</span><b>Out of scope</b></div></div>
          </section>
        </div>
        <section className="section-block" id="orchestration"><div className="section-heading"><div><div className="eyebrow">PLATFORM ARCHITECTURE</div><h2>Control modules</h2><p>Shared services — not separate admin applications.</p></div><span className="module-count">09 MODULES</span></div>
          <div className="module-grid">{controlModules.map((module,index)=><article className="module-card" key={module.id}><div className="module-card-top"><span className="module-index">{String(index+1).padStart(2,"0")}</span><Status tone={module.state==="foundation"?"green":"amber"}>{module.state==="foundation"?"Foundation":"Planned"}</Status></div><h3>{module.name}</h3><p>{module.description}</p></article>)}</div>
        </section>
        <div className="two-column lower-grid">
          <section className="section-block" id="access"><div className="section-heading compact"><div><div className="eyebrow">IDENTITY BOUNDARIES</div><h2>Identity & access</h2></div><Fingerprint size={18}/></div><div className="security-summary"><KeyRound size={18}/><div><b>Privileged operations are locked</b><p>Provider adapters and role enforcement must be configured before any write operation can be enabled.</p></div></div></section>
          <section className="section-block" id="security"><div className="section-heading compact"><div><div className="eyebrow">GUARDRAILS</div><h2>Security policy</h2></div><ShieldCheck size={18}/></div><ul className="policy-list">{Object.entries(runtimePolicy).map(([key,value])=><li key={key}><CheckCircle2 size={14}/><span><b>{key.replace(/([A-Z])/g," $1").replace(/^./,s=>s.toUpperCase())}</b><small>{value}</small></span></li>)}</ul></section>
        </div>
        <section className="section-block audit-block" id="audit"><div className="section-heading compact"><div><div className="eyebrow">ACTIVITY</div><h2>Audit trail</h2></div><Status>Awaiting first operation</Status></div><div className="empty-state"><Database size={21}/><b>No control-plane operations recorded</b><p>Once authenticated adapters are connected, every privileged action will be recorded with its actor, target, policy decision and outcome.</p></div></section>
        <footer className="footer"><span>OPECLAX CONTROL PLANE <i>·</i> FOUNDATION 0.1.0</span><span>PREVIEW-FIRST <i>·</i> LEAST PRIVILEGE <i>·</i> AUDITABLE</span></footer>
      </div>
    </section>
  </main>;
}