# Zaid Bin Khalid
### Senior Python (Odoo) Developer

I’m a Senior Python (Odoo) Developer based in Lahore, Pakistan, with **4+ years of experience** building, customizing and maintaining ERP solutions for international clients. My work focuses on Odoo custom development, business process automation, third-party integrations, POS, manufacturing, accounting and operational workflows.

I work across Odoo Community and Enterprise, with hands-on development across Odoo 14–19 and migration work targeting Odoo 20. I also handle functional client discussions, technical estimations, implementation support and coordination with development teams.

## Portfolio

**Live website:** [m-zaid-777.github.io/zaid-portfolio](https://m-zaid-777.github.io/zaid-portfolio/)

The portfolio presents my professional experience, technical skills and education. The [Work archive](https://m-zaid-777.github.io/zaid-portfolio/work/) contains 48 client and university projects, with a work description and a corresponding [project note](https://m-zaid-777.github.io/zaid-portfolio/writing/) for each one. Eight university projects cover web applications, static websites and C++ console programs.

## Selected Project Work

| Project | Area | Summary |
|---|---|---|
| Fresh Meat | Manufacturing · Odoo 19 | Barcode palletizing, secondary units of measure, lot traceability, carton labels and packing-station workflows, with fulfillment integrations. |
| Jake Owen: DTF Transfer Management | Sales automation · Odoo 18 | Bulk product-variant wizard with stock visibility, quantity-based pricing, QR labels, due dates and CSV support. |
| Mac McAdams: Intercompany Migration | Migration · Odoo 16–19 | Database and addon migration, RFQ workflow automation, attendance kiosk updates, invoice reporting and intercompany automation. |
| OneEightyOne | Website · Odoo 19 | Custom website theme with SCSS design tokens, responsive QWeb snippets, mega menu, showcase pages and careers functionality. |
| Bolt Restaurant | POS · Odoo 16 | Kitchen display and ticket workflows, FBR reporting automation, mobile order APIs, employee restrictions and location-aware stock visibility. |
| Big Jerry’s Fencing | Integrations | Vonage SMS integration, Outlook Sent Items synchronization and communication histories on customer and sales records. |
| Ektefa | Payroll integration | Secure payroll-to-accounting API integration for salary, loan, allowance and deduction journal entries. |
| ZATCA B2B and B2C | E-invoicing | Odoo Accounting and POS integration with XML generation, certificate handling, ECDSA signing, API communication and QR codes. |
| Blue C Mobile | Billing integration | Aradial integration for invoices, credit notes and payments, with scheduled retrieval, API logs and automated document delivery. |
| TTI Testing Laboratories | ERP implementation | Odoo implementation across Sales, Accounting, Purchase, HR, Payroll and Recruitment, including ZKT biometric attendance integration. |

Additional work includes CRM and SSO integrations, field service, warehouse synchronization, payment gateways, logistics portals, helpdesk, reporting, server relocation and Odoo version migration. Project descriptions are summarized for confidentiality.

The [Byte ERP migration](https://m-zaid-777.github.io/zaid-portfolio/work/34-byte-erp-odoo-20-migration/) covers addon compatibility work and selected checks. Full Odoo 20 acceptance testing is still pending.

## Professional Experience

### Senior Odoo Developer at [Byte Legions](https://bytelegions.com/)
**July 2025 – Present · Lahore, Pakistan**

- Develop and maintain Odoo Community and Enterprise solutions across client projects.
- Deliver customizations for manufacturing, inventory, POS, CRM, website, HR and integrations.
- Contribute to Odoo migrations, technical estimations, code reviews and developer interviews.
- Work with international clients and coordinate technical delivery.

### Python (Odoo) Developer at Visiomate
**December 2023 – July 2025 · Lahore, Pakistan**

- Customized Odoo Sales, Purchase, Accounting, POS, Inventory, Project and HR workflows.
- Delivered integrations for messaging, invoicing, payroll, payments and external services.
- Contributed to restaurant POS solutions and led an end-to-end Odoo implementation for TTI Testing Laboratories.

## Technical Skills

- **Odoo & ERP:** Odoo Community and Enterprise, custom addons, ORM, OWL, QWeb, POS, MRP, Accounting, Inventory, Sales, CRM, HR and reports.
- **Programming & APIs:** Python, JavaScript, Django, Django REST Framework, REST APIs, XML-RPC and third-party integrations.
- **Data & Frontend:** PostgreSQL, MySQL, XML, HTML, CSS, SCSS, Bootstrap, jQuery and Chart.js.
- **Reporting & Analytics:** PDF and Excel reporting, NumPy, Pandas, Matplotlib and Seaborn.
- **AI & Machine Learning:** TensorFlow, machine learning and natural language processing.

## Education & Certification

- **BSc (Hons.) Computer Science**, University of Gujrat, Lahore Campus (2017–2021).
- **Artificial Intelligence: Machine Learning and Deep Learning**, NAVTTC, Government of Pakistan.

## Recognition

- Employee of the Month at Visiomate, May 2024.
- Employee of the Year at Visiomate, December 2024.

## Contact

- **Email:** [m.zaidbinkhalid777@gmail.com](mailto:m.zaidbinkhalid777@gmail.com)
- **Phone:** [+92 313 478 3707](tel:+923134783707)
- **WhatsApp:** [Available from the portfolio contact page](https://m-zaid-777.github.io/zaid-portfolio/contact/)
- **LinkedIn:** [linkedin.com/in/zaid-odoo](https://www.linkedin.com/in/zaid-odoo)
- **GitHub:** [M-Zaid-777](https://github.com/M-Zaid-777)
- **CV:** [Download PDF](https://m-zaid-777.github.io/zaid-portfolio/Zaid-Bin-Khalid-CV.pdf)

---

## Build and Preview

This repository contains the portfolio source and exports a static website. GitHub Pages serves the exported HTML, CSS, JavaScript and assets; no backend server is required.

Use Node.js 24 and pnpm 11.25.0 to match the deployment workflow. Install dependencies and preview the site at `http://localhost:3000`:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Build and check the static export with:

```sh
pnpm build
pnpm check:export
```

The build generates `out/` and copies the CV from `public/`. Production builds use the `/zaid-portfolio` base path. To preview at the local root, use `pnpm dev`.

## GitHub Pages Deployment

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and checks the static export before it deploys to GitHub Pages. It runs when `main` changes and can also be run manually from the repository's Actions tab. Set the Pages source to **GitHub Actions** under **Settings > Pages > Build and deployment**.

## Updating content

- Edit [`src/data/site.ts`](src/data/site.ts) for profile, experience and contact details.
- Edit [`src/data/projects.json`](src/data/projects.json) for project summaries and reference links. Project URLs are derived from the row number and title, so changing either can break existing links.
- Edit [`src/data/notes.ts`](src/data/notes.ts) for the work descriptions on project detail pages and the longer notes under Writing. For a new project, add a note that references its project slug.
- Replace [`public/Zaid-Bin-Khalid-CV.pdf`](public/Zaid-Bin-Khalid-CV.pdf) to update the site's downloadable CV, then rebuild.

## Repository Structure

```text
.
├── .github/workflows/deploy.yml
├── public/Zaid-Bin-Khalid-CV.pdf
├── scripts/check-export.mjs
├── src/
│   ├── app/
│   ├── components/
│   └── data/
├── next.config.ts
├── package.json
└── pnpm-lock.yaml
```

© Zaid Bin Khalid. All rights reserved.
