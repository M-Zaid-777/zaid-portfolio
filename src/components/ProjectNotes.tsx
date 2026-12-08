"use client";

import Link from "next/link";
import { useState } from "react";

export type ProjectNoteListing = {
  slug: string;
  title: string;
  project: string;
  projectCategory: string;
  text: string;
  searchText: string;
  order: number;
};

export function ProjectNotes({ notes }: { notes: ProjectNoteListing[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("featured");
  const query = search.trim().toLocaleLowerCase();
  const categories = [...new Set(notes.map(note => note.projectCategory))]
    .sort((a, b) => a.localeCompare(b));

  const visible = notes
    .filter(note => {
      const searchableText = [note.title, note.project, note.projectCategory, note.text, note.searchText].join(" ");
      return (!category || note.projectCategory === category)
        && (!query || searchableText.toLocaleLowerCase().includes(query));
    })
    .sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "project") return a.project.localeCompare(b.project);
      return a.order - b.order;
    });

  const hasFilters = Boolean(query || category || sort !== "featured");
  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setSort("featured");
  };

  return <>
    <div className="work-controls notes-controls" role="search" aria-label="Find project notes">
      <label htmlFor="note-search">Search notes<input id="note-search" type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Title, project, technology or topic" /></label>
      <label htmlFor="note-category">Work area<select id="note-category" value={category} onChange={event => setCategory(event.target.value)}><option value="">All work areas</option>{categories.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
      <label htmlFor="note-sort">Sort by<select id="note-sort" value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured order</option><option value="title">Title: A to Z</option><option value="project">Project: A to Z</option></select></label>
    </div>
    <div className="work-results"><p role="status" aria-live="polite">Showing {visible.length} of {notes.length} project notes</p>{hasFilters && <button type="button" onClick={clearFilters}>Clear filters</button>}</div>
    {visible.length > 0 ? <div className="notes-results">{visible.map(note => <article key={note.slug} className="writing-item">
      <span>PROJECT NOTE / {String(note.order).padStart(2, "0")}</span>
      <div>
        <h2><Link href={"/writing/" + note.slug + "/"}>{note.title} ↗</Link></h2>
        <p>{note.text}</p>
        <small>{note.project} · {note.projectCategory}</small>
      </div>
    </article>)}</div> : <div className="work-empty"><p>No project notes match those filters.</p><button type="button" onClick={clearFilters}>Show all notes</button></div>}
  </>;
}
