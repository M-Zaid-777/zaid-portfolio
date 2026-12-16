const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (process.env.NODE_ENV === "production" ? "/zaid-portfolio" : "");

export const byteLegions = { name: "Byte Legions", url: "https://bytelegions.com/" };

export const site = {
  name: "Zaid Bin Khalid",
  role: "Senior Python and Odoo Developer",
  location: "Lahore, Pakistan",
  email: "m.zaidbinkhalid777@gmail.com",
  phone: "+923134783707",
  phoneDisplay: "+92 313 4783707",
  intro: "I build Odoo systems that fit the way teams work.",
  about: "Over four years of Odoo development across manufacturing, retail, accounting, HR, websites and integrations, including current Odoo 20 migration work.",
  social: {
    linkedin: "https://www.linkedin.com/in/zaid-odoo",
    github: "https://github.com/M-Zaid-777",
  },
  specialties: [
    { title: "Odoo applications", description: "Sales, inventory, manufacturing, POS, accounting, HR, CRM and websites." },
    { title: "Integrations", description: "Messaging, payments, shipping, finance, calendars and custom APIs." },
    { title: "Interfaces", description: "OWL, QWeb, JavaScript, customer portals and responsive themes." },
    { title: "Data and upgrades", description: "Python, PostgreSQL, Django, reports and migrations across Odoo versions." },
  ],
  experience: [
    { dates: "2025 TO PRESENT", title: "Senior Odoo Developer", company: byteLegions.name, location: "Lahore", url: byteLegions.url },
    { dates: "2023 TO 2025", title: "Python Odoo Developer", company: "Visiomate", location: "Lahore", url: "https://www.visiomate.com/" },
    { dates: "2022 TO 2023", title: "Python Odoo Developer", company: "Altapete Solutions", location: "Lahore", url: "https://www.altapetesolutions.com/" },
    { dates: "2022", title: "Python Odoo Intern", company: "Altapete Solutions", location: "Lahore", url: "https://www.altapetesolutions.com/" },
  ],
  education: "BSc (Hons.) Computer Science, University of Gujrat Lahore Campus, 2021",
  recognition: [
    { label: "Employee of the Year, Visiomate, 2024", url: "" },
    { label: "Employee of the Month, Visiomate, May 2024", url: "" },
    { label: "Recognized by Visiomate for contributing as a team member", url: "https://www.linkedin.com/posts/visiomate_visiomate-topteamlead-mobileapp-activity-7206250502437629952-khQV" },
    { label: "Artificial Intelligence: Machine Learning and Deep Learning, NAVTTC", url: "" },
  ],
  cv: `${basePath}/Zaid-Bin-Khalid-CV.pdf`,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://m-zaid-777.github.io/zaid-portfolio",
  description: "Portfolio of Zaid Bin Khalid, a senior Python and Odoo developer in Lahore, Pakistan.",
} as const;
