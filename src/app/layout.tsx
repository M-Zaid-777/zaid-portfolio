import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { site } from "@/data/site";
import "@fontsource-variable/bitter/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", title: site.name, description: site.description, url: site.url },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Header />{children}<footer className="wrap footer"><span>© 2026 {site.name.toUpperCase()}</span><span>{site.location.toUpperCase()}</span><Link href="/contact/">GET IN TOUCH ↗</Link></footer><Motion /></body></html>;
}
