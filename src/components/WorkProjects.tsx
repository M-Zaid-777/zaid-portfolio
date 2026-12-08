"use client";

import Link from "next/link";
import { useState } from "react";
import { ProjectClient } from "@/components/ProjectClient";
import { projects } from "@/data/projects";

const categories = [...new Set(projects.map(project => project.category))].sort((a, b) => a.localeCompare(b));

export function WorkProjects() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("featured");
  const query = search.trim().toLocaleLowerCase();

  const visible = projects
    .filter(project => (!category || project.category === category)
      && (!query || `${project.title} ${project.client} ${project.category} ${project.description}`.toLocaleLowerCase().includes(query)))
    .sort((a, b) => {
      if (sort === "title-asc") return a.title.localeCompare(b.title);
      if (sort === "title-desc") return b.title.localeCompare(a.title);
      if (sort === "category") return a.category.localeCompare(b.category) || a.title.localeCompare(b.title);
      return a.id - b.id;
    });

  const hasFilters = search !== "" || category !== "" || sort !== "featured";
  const clearFilters = () => { setSearch(""); setCategory(""); setSort("featured"); };

  return <>
    <div className="work-controls" role="search" aria-label="Find projects">
      <label htmlFor="project-search">Search projects<input id="project-search" type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Project, client or skill" /></label>
      <label htmlFor="project-category">Category<select id="project-category" value={category} onChange={event => setCategory(event.target.value)}><option value="">All categories</option>{categories.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
      <label htmlFor="project-sort">Sort by<select id="project-sort" value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured order</option><option value="title-asc">Title: A to Z</option><option value="title-desc">Title: Z to A</option><option value="category">Category</option></select></label>
    </div>
    <div className="work-results"><p role="status" aria-live="polite">Showing {visible.length} of {projects.length} projects</p>{hasFilters && <button type="button" onClick={clearFilters}>Clear filters</button>}</div>
    {visible.length > 0 ? <div className="archive-grid">{visible.map(project => <article className="archive-card" key={project.slug}><span className="archive-meta"><ProjectClient client={project.client} /> · {project.category}</span><h3><Link href={`/work/${project.slug}/`}>{project.title} ↗</Link></h3><p>{project.description}</p></article>)}</div> : <div className="work-empty"><p>No projects match those filters.</p><button type="button" onClick={clearFilters}>Show all projects</button></div>}
  </>;
}
