import type { Metadata } from "next";
import { ProjectNotes } from "@/components/ProjectNotes";
import { notes } from "@/data/notes";

const noteListings = notes.map((note, index) => ({
  slug: note.slug,
  title: note.title,
  project: note.project,
  projectCategory: note.projectCategory,
  text: note.text,
  searchText: [note.work, ...note.sections.flatMap(section => [section.heading, section.body])].join(" "),
  order: index + 1,
}));

export const metadata: Metadata = {
  title: "Writing",
  description: "Search and filter project notes on Odoo, web development, integrations, university projects and infrastructure by Zaid Bin Khalid.",
};

export default function Writing() {
  return <main id="main">
    <section className="page-hero wrap">
      <p className="eyebrow">03 / WRITING</p>
      <h1>Project <em>notes.</em></h1>
      <p>Search by project, technology or topic, or filter notes by work area.</p>
      <div className="page-shape" aria-hidden="true"><span>✳</span><small>IDEAS / IMPLEMENTATION</small></div>
    </section>
    <section className="writing-list wrap" aria-label="All project notes">
      <ProjectNotes notes={noteListings} />
    </section>
  </main>;
}
