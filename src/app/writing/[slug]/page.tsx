import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { notes } from "@/data/notes";
import { site } from "@/data/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return notes.map(note => ({ slug: note.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const note = notes.find(item => item.slug === slug); return { title: note?.title ?? "Project note", description: note?.text, alternates: { canonical: `${site.url}/writing/${slug}/` }, openGraph: { title: note?.title, description: note?.text, url: `${site.url}/writing/${slug}/` } }; }
export default async function Note({ params }: Props) { const { slug } = await params; const note = notes.find(item => item.slug === slug); if (!note) notFound(); return <main id="main"><article className="note-page wrap"><Link className="back-link" href="/writing/">← Project notes</Link><p className="eyebrow">PROJECT NOTE / {note.project.toUpperCase()}</p><h1>{note.title}<span className="accent-dot">.</span></h1><p className="note-lead">{note.text}</p>{note.sections.map(section => <section className="note-detail" key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}<div className="note-project-link"><Link className="button primary" href={note.projectHref}>View the project ↗</Link></div></article></main>; }
