import type { Metadata } from "next";
import { WorkProjects } from "@/components/WorkProjects";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Client and university projects in Odoo, integrations, web applications, static websites and C++ by Zaid Bin Khalid.",
};

export default function Work() {
  return <main id="main">
    <section className="page-hero wrap">
      <p className="eyebrow">01 / WORK</p>
      <h1>About my <em>work.</em></h1>
      <p>This archive brings together client work and projects I built at university. Use the filters to explore Odoo workflows, integrations, web applications, static websites and C++ programs.</p>
      <div className="page-shape" aria-hidden="true"><span>{projects.length}</span><small>PROJECTS</small></div>
    </section>
    <section className="work-story"><div className="wrap">
      <article><span>01 / THE APPROACH</span><div><h2>Start where the work happens<em>.</em></h2><p>I begin with the real workflow: what someone scans, enters, checks and hands to the next person. Then I shape Odoo around that flow. It keeps the solution useful after the project team has moved on.</p></div></article>
      <article><span>02 / THE BUILD</span><div><h2>One system, many moving parts<em>.</em></h2><p>My projects join modules, reports, portals and outside services. A barcode on a pallet can affect inventory, manufacturing, traceability and delivery documents. Those links have to work together.</p></div></article>
      <article><span>03 / THE LONG VIEW</span><div><h2>Built to keep working<em>.</em></h2><p>Odoo changes quickly. I have moved customizations from version 13 through Odoo 20 migration work, repaired integrations and reworked interfaces for newer releases. I aim for clear code that the next developer can understand.</p></div></article>
    </div></section>
    <section className="work-section subpage-work"><div className="wrap">
      <p className="eyebrow">THE PROJECTS</p>
      <h2>Project <em>archive.</em></h2>
      <WorkProjects />
    </div></section>
  </main>;
}
