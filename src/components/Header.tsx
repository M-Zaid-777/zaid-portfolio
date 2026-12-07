"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type KeyboardEvent as ReactKeyboardEvent, useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

const links = [{ href: "/", label: "Home" }, { href: "/work/", label: "Work" }, { href: "/about/", label: "About" }, { href: "/writing/", label: "Writing" }, { href: "/contact/", label: "Contact" }];

export function Header() {
  const pathname = usePathname();
  const currentPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  useEffect(() => { document.body.classList.toggle("menu-open", open); return () => document.body.classList.remove("menu-open"); }, [open]);
  useEffect(() => { if (open) menu.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menu.current?.contains(target) && !button.current?.contains(target)) {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);
  function keepFocusInMenu(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key !== "Tab") return;
    const items = menu.current?.querySelectorAll<HTMLAnchorElement>("a[href]");
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  return <header className="header multi-header">
    <Link className="brand" href="/" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}><span className="brand-mark">Z<span>.</span></span><span>ZAID BIN KHALID<small>PYTHON / ODOO DEVELOPER</small></span></Link>
    <button ref={button} className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>{open ? "Close ×" : "Menu ☰"}</button>
    <Link className="nav-contact" href="/contact/" onClick={() => setOpen(false)}>Hire me <span>↗</span></Link>
    <nav ref={menu} className="site-menu" id="site-menu" aria-label="Main navigation" hidden={!open} onKeyDown={keepFocusInMenu}>
      <div className="menu-intro">ZAID BIN KHALID <span>PYTHON / ODOO DEVELOPER</span></div>
      {links.map(link => <Link key={link.href} href={link.href} aria-current={currentPath === link.href || (link.href !== "/" && currentPath.startsWith(link.href)) ? "page" : undefined} onClick={() => setOpen(false)}>{link.label}</Link>)}
      <div className="menu-socials"><a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={site.social.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={`mailto:${site.email}`}>Email ↗</a></div>
    </nav>
  </header>;
}
