import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectClient } from "@/components/ProjectClient";
import { notes } from "@/data/notes";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return {
    title: project?.title ?? "Project",
    description: project?.description,
    alternates: { canonical: `${site.url}/work/${slug}/` },
    openGraph: { title: project?.title, description: project?.description, url: `${site.url}/work/${slug}/` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(item => item.slug === slug);
  if (index < 0) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter(item => item.category === project.category && item.slug !== slug).slice(0, 3);
  const note = notes.find(item => item.projectHref === `/work/${slug}/`);

  return <main id="main"><article className="project-page wrap">
    <Link className="back-link" href="/work/">← All projects</Link>
    <div className="project-page-heading"><div><p className="eyebrow">{project.category.toUpperCase()} / PROJECT {String(project.id).padStart(2, "0")}</p><h1>{project.title}<span className="accent-dot">.</span></h1></div><p>{project.description}</p></div>
    <div className={`project-hero-graphic tone-${project.id % 4}`} aria-label={`${project.category} project illustration`} role="img"><span>{String(project.id).padStart(2, "0")}</span><strong>{project.category}</strong><i aria-hidden="true" /></div>
    <div className="project-page-info"><div><span>CLIENT / CONTEXT</span><p><ProjectClient client={project.client} /></p></div><div><span>AREA OF WORK</span><p>{project.category}</p></div>{project.links.length > 0 && <div><span>REFERENCE</span><p>{project.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}</p></div>}</div>
    {note && <section className="project-feature-note">
      <h2>What I worked on</h2>
      <p>{note.work}</p>
      <div className="note-project-link">
        <h3 className="eyebrow">PROJECT NOTE</h3>
        <p>{note.text}</p>
        <Link className="button text-button" href={`/writing/${note.slug}/`}>{note.title} ↗</Link>
      </div>
    </section>}
    {related.length > 0 && <section className="related-projects"><p className="eyebrow">MORE IN {project.category.toUpperCase()}</p><h2>Related <em>projects.</em></h2><div>{related.map(item => <Link key={item.slug} href={`/work/${item.slug}/`}><span>{String(item.id).padStart(2, "0")}</span><strong>{item.title}</strong><span>↗</span></Link>)}</div></section>}
    <nav className="project-pager" aria-label="Project navigation"><Link href={`/work/${previous.slug}/`}>← <span>{previous.title}</span></Link><Link href={`/work/${next.slug}/`}><span>{next.title}</span> →</Link></nav>
  </article></main>;
}
