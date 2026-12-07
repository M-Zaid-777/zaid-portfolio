import type { Metadata } from "next";
import Link from "next/link";
import { notes } from "@/data/notes";
export const metadata: Metadata = { title: "Writing", description: "Project notes from Zaid Bin Khalid's Odoo work." };
export default function Writing() { return <main id="main"><section className="page-hero wrap"><p className="eyebrow">03 / WRITING</p><h1>Project <em>notes.</em></h1><p>Short explanations of selected Odoo projects, based on the work in my CV.</p><div className="page-shape" aria-hidden="true"><span>✳</span><small>IDEAS / IMPLEMENTATION</small></div></section><section className="writing-list wrap">{notes.map((note, index) => <article key={note.slug} className="writing-item"><span>PROJECT NOTE / {String(index + 1).padStart(2, "0")}</span><div><h2><Link href={`/writing/${note.slug}/`}>{note.title} ↗</Link></h2><p>{note.text}</p><small>{note.project}</small></div></article>)}</section></main>; }
