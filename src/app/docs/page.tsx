import Link from "next/link";
import { ArrowRight, BookOpen, Cloud, GitBranch, Layers3, LockKeyhole, Workflow } from "lucide-react";
const guides = [
  {href:"/docs/architecture",tag:"FOUNDATION",title:"Architecture & managed projects",body:"Understand the Control Plane, its shared modules, project registry and integration boundaries.",icon:Layers3,read:"8 min"},
  {href:"/docs/integrations",tag:"CONNECTIVITY",title:"Integration adapters",body:"Configure GitHub, Cloudflare and GitLab using scoped credentials and verified API responses.",icon:GitBranch,read:"10 min"},
  {href:"/docs/preview",tag:"DELIVERY",title:"Preview deployment lifecycle",body:"Follow the build, Preview deployment, Access and endpoint verification sequence.",icon:Cloud,read:"9 min"},
  {href:"/docs/security",tag:"GOVERNANCE",title:"Security & authorization",body:"Review ADMIN boundaries, deny-by-default policy, secret handling and audit expectations.",icon:LockKeyhole,read:"7 min"}
];
export default function DocsHome() {
 return <main className="docs-shell">
  <header className="docs-header"><Link href="/" className="docs-brand"><img src="/brand/opeclax-docs-logo.svg" alt="OPECLAX Documentation" width="220" height="44"/></Link><nav><Link href="/about">About</Link><Link href="/">Dashboard</Link><a href="https://github.com/zskbot/OPECLAX" target="_blank" rel="noreferrer">GitHub ↗</a></nav></header>
  <div className="docs-layout"><aside className="docs-sidebar"><span>DOCUMENTATION</span><Link className="selected" href="/docs">Overview</Link><span>GET STARTED</span><Link href="/docs/architecture">Architecture</Link><Link href="/docs/integrations">Integrations</Link><span>OPERATIONS</span><Link href="/docs/preview">Preview workflow</Link><Link href="/docs/security">Security & access</Link></aside>
   <article className="docs-content"><div className="docs-eyebrow">OPECLAX / DOCUMENTATION</div><h1>Build with one<br/><em>shared control plane.</em></h1><p className="docs-lead">Technical guidance for the OPECLAX platform: its architecture, managed projects, integration adapters, Preview delivery and security model.</p><div className="docs-callout"><BookOpen size={18}/><div><b>Foundation status</b><p>OPECLAX is under active development. Some adapters and deployment workflows are foundations only. Each guide distinguishes implemented behavior from pending verification.</p></div></div>
   <div className="docs-guide-heading"><span>GUIDES / 04</span><h2>Explore the platform</h2></div><div className="docs-card-grid">{guides.map(({href,tag,title,body,icon:Icon,read})=><Link className="docs-card" href={href} key={href}><div className="docs-card-top"><Icon size={18}/><span>{tag}</span></div><h3>{title}</h3><p>{body}</p><div className="docs-card-bottom"><span>{read} read</span><ArrowRight size={15}/></div></Link>)}</div>
   <div className="docs-next"><Workflow size={20}/><div><b>New to OPECLAX?</b><p>Start with the architecture guide to understand how projects and integrations fit together.</p></div><Link href="/docs/architecture">Start here <ArrowRight size={14}/></Link></div>
   <footer className="docs-footer">OPECLAX DOCUMENTATION <span>FOUNDATION 0.1.0 · PREVIEW FIRST</span></footer></article>
  </div>
 </main>;
}