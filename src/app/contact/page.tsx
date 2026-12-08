import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Talk to Zaid Bin Khalid about Odoo development, migrations, integrations and Python projects." };

const whatsappUsername = "@M.ZBK";

export default function Contact() {
  return (
    <main id="main">
      <section className="page-hero wrap contact-hero">
        <p className="eyebrow">04 / CONTACT</p>
        <h1>Let&apos;s make it <em>work.</em></h1>
        <p>Tell me what you are building or where your Odoo system needs help. I&apos;ll reply by email.</p>
      </section>
      <section className="contact-panel wrap">
        <div>
          <p className="eyebrow">START A CONVERSATION</p>
          <h2>Have a project in mind<em>?</em></h2>
          <p>Based in {site.location}, working with teams internationally.</p>
          <a href={`mailto:${site.email}`}>{site.email} ↗</a>
          <a href={`tel:${site.phone}`}>{site.phoneDisplay} ↗</a>
          <a
            aria-label={`Chat on WhatsApp with ${whatsappUsername}`}
            href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            WhatsApp {whatsappUsername} ↗
          </a>
        </div>
        <div className="contact-form-pending">
          <p className="eyebrow">DIRECT CONTACT</p>
          <h3>Send me an email.</h3>
          <p>Share a little about your project and the result you need. I will reply to you directly.</p>
          <a className="button primary" href={`mailto:${site.email}?subject=Portfolio%20inquiry`}>Open email ↗</a>
        </div>
      </section>
    </main>
  );
}
