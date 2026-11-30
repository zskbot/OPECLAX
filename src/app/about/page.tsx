import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Boxes, Cable, Cloud, GitBranch, ShieldCheck, Workflow } from "lucide-react";

const principles = [
  { title: "One shared control plane", body: "OPECLAX coordinates projects and infrastructure from one operational layer. It does not create a separate admin application for every integration.", icon: Workflow },
  { title: "Preview before production", body: "Changes are built and verified in isolated Preview or staging environments. Production promotion remains a separate approval boundary.", icon: Cloud },
  { title: "Least privilege by default", body: "Each adapter receives only the scopes required for its declared capability. Read access and write access are separate contracts.", icon: ShieldCheck },
  { title: "Evidence over assumptions", body: "Connection states, inventory and deployment status come from real API responses and verifiable execution records.", icon: Cable }
];
const layers = [
  ["01", "OPECLAX Control Plane", "Shared orchestration, policy and audit surface."],
  ["02", "Integration adapters", "GitHub, GitLab and Cloudflare with isolated credentials."],
  ["03", "Managed project registry", "OKK and verified service/repository mappings."],
  ["04", "Preview verification", "Build evidence, access checks and endpoint smoke tests."]
];
export default function AboutPage() {
  return <main className="marketing-shell">
    <header className="marketing-header"><Link href="/" className="marketing-brand"><img src="/brand/opeclax-symbol.svg" alt="" width="34" height="34"/><span>OPECLAX</span><small>ABOUT</small></Link><nav><Link href="/docs">Documentation</Link><Link href="/">Dashboard</Link><a href="https://github.com/zskbot/OPECLAX" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a></nav></header>
    <section className="marketing-hero"><div className="marketing-eyebrow">DEVELOPER INFRASTRUCTURE / CONTROL PLANE</div><h1>One control plane.<br/><span>Every managed project.</span></h1><p>OPECLAX is the shared operational layer for coordinating developer projects, source repositories, CI/CD and cloud infrastructure — with Preview-first delivery and explicit security boundaries.</p><div className="marketing-actions"><Link href="/docs" className="primary-link">Explore documentation <ArrowUpRight size={15}/></Link><Link href="/" className="secondary-link">Open dashboard <ArrowUpRight size={15}/></Link></div><div className="marketing-art"><img src="/brand/opeclax-app-icon.svg" alt="OPECLAX geometric control-plane mark"/></div><div className="hero-foot"><span>CONTROL / OBSERVE / VERIFY</span><span>FOUNDATION 0.1.0</span></div></section>
    <section className="marketing-section"><div className="marketing-section-heading"><span>01 / PRINCIPLES</span><h2>Designed for controlled operations.</h2></div><div className="principle-grid">{principles.map(({title,body,icon:Icon})=><article key={title}><Icon size={20}/><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="marketing-section architecture-section"><div className="marketing-section-heading"><span>02 / ARCHITECTURE</span><h2>A shared layer, not scattered dashboards.</h2></div><div className="architecture-list">{layers.map(([number,title,body])=><article key={number}><b>{number}</b><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
    <section className="marketing-section"><div className="marketing-section-heading"><span>03 / MANAGED ECOSYSTEM</span><h2>Projects stay independent. Operations stay unified.</h2></div><div className="ecosystem-grid"><article><Boxes/><h3>OKK</h3><p>Managed developer platform integrated into the central OPECLAX registry.</p><a href="https://github.com/zskbot/okk.ai" target="_blank" rel="noreferrer">Repository <ArrowUpRight size={13}/></a></article><article><GitBranch/><h3>GitHub & GitLab</h3><p>Source, branches, pull requests, pipelines and verifiable delivery evidence.</p><Link href="/docs/integrations">Integration guide <ArrowUpRight size={13}/></Link></article><article><Cloud/><h3>Cloudflare</h3><p>Worker inventory and isolated Preview release workflows behind existing Access controls.</p><Link href="/docs/preview">Preview guide <ArrowUpRight size={13}/></Link></article></div></section>
    <footer className="marketing-footer"><span>OPECLAX / CONTROL PLANE</span><span><Link href="/docs">DOCS</Link> · <Link href="/">DASHBOARD</Link> · <a href="https://github.com/zskbot/OPECLAX">SOURCE</a></span></footer>
  </main>;
}