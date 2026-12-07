import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

const featuredProjects = [1, 34, 35, 4].map(id => projects.find(project => project.id === id)!);

export default function Home() {
  return <main id="main">
    <section className="hero wrap">
      <div className="hero-copy"><p className="eyebrow">LAHORE, PAKISTAN · WORKING GLOBALLY</p><h1>Hi, I&apos;m <em>Zaid.</em></h1><p className="hero-description">{site.intro} I work across manufacturing, retail, finance and the web.</p><div className="actions"><Link className="button primary" href="/work/">Explore my work ↗</Link><a className="button text-button" href={site.cv} download>Download CV ↓</a></div></div>
      <div className="hero-art" aria-hidden="true"><div className="art-circle"><div className="art-center"><span>ODOO</span><strong>Built around<br />your business.</strong></div><div className="orbit o1" /><div className="orbit o2" /><span className="art-node n1">SALES</span><span className="art-node n2">INVENTORY</span><span className="art-node n3">FINANCE</span><span className="art-node n4">PEOPLE</span></div></div>
    </section>
    <section className="intro wrap"><div className="section-label">ABOUT</div><div><h2>Built for the way <em>you work.</em></h2><p>{site.about}</p><Link className="button text-button" href="/about/">More about me ↗</Link></div></section>
    <section className="work-section"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Selected <em>projects.</em></h2></div><Link href="/work/">View all {projects.length} projects ↗</Link></div><div className="archive-grid">{featuredProjects.map(project => <article className="archive-card" key={project.slug}><h3><Link href={`/work/${project.slug}/`}>{project.title} ↗</Link></h3><p>{project.description}</p><span className="archive-meta">{project.category}</span></article>)}</div></div></section>
    <section className="code-section"><div className="wrap"><p className="eyebrow">PUBLIC CODE</p><h2>More than client work<em>.</em></h2><p>My GitHub profile includes web projects and earlier experiments. Browse the repositories and code directly.</p><a className="button code-link" href={site.social.github} target="_blank" rel="noopener noreferrer">Explore GitHub ↗</a></div></section>
    <section className="page-cta wrap"><h2>Let&apos;s work <em>together.</em></h2><p>Have an Odoo project or integration in mind?</p><a className="button primary" href={`mailto:${site.email}`}>Email Zaid ↗</a></section>
  </main>;
}
