import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "The experience, skills and background of Zaid Bin Khalid, a Python and Odoo developer in Lahore.",
};

export default function About() {
  return <main id="main">
    <section className="page-hero about-hero wrap"><p className="eyebrow">02 / ABOUT</p><h1>About <em>me.</em></h1><p>{site.about}</p><div className="page-shape" aria-hidden="true"><span className="page-shape-mark">Z<i>.</i></span><small>LAHORE / PAKISTAN</small></div></section>
    <section className="about-narrative"><div className="wrap"><p className="eyebrow">THE BACKGROUND</p><h2>I build software for people who have a job to get done<em>.</em></h2><div className="about-narrative-copy"><p>My work has taken me from small Odoo fixes to manufacturing flows, migrations and integrations used across whole businesses. I spend time understanding the everyday steps before changing the system behind them.</p><p>Since 2022, I have worked with teams and clients in Pakistan, the UK, the USA, Ireland, Canada, Saudi Arabia, Singapore and Trinidad and Tobago. The problems vary, but the aim stays practical: make the next task easier for the person using the software.</p></div></div></section>
    <section className="about-specialties"><div className="wrap"><p className="eyebrow">WHERE I WORK BEST</p><h2>Across the whole <em>workflow.</em></h2><div className="capabilities">{site.specialties.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div></section>
    <section className="experience-section"><div className="wrap experience"><div><p className="eyebrow">EXPERIENCE</p><h2>Where I have <em>worked.</em></h2><a className="button text-button" href={site.cv} download>Download CV ↓</a></div><div className="timeline">{site.experience.map((item, index) => <article key={`${item.company}-${index}`}><span>{item.dates}</span><div><h3>{item.title}</h3><p>{item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.company} ↗</a> : item.company}, {item.location}</p></div></article>)}<div className="education"><span>EDUCATION</span><p>{site.education}</p></div><div className="education"><span>RECOGNITION & LEARNING</span><ul className="recognition-list">{site.recognition.map(item => <li key={item.label}>{item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.label} ↗</a> : item.label}</li>)}</ul></div></div></div></section>
    <section className="page-cta wrap"><h2>Have something to build<em>?</em></h2><Link className="button primary" href="/contact/">Get in touch ↗</Link><Link className="button text-button" href="/work/">See the work ↗</Link></section>
  </main>;
}
