import raw from "./projects.json";

type Row = [string, string, string, string, ...[string, string][]];
export const projects = (raw as Row[]).map((row, index) => ({
  id: index + 1,
  title: row[0],
  client: row[1],
  category: row[2],
  description: row[3],
  links: row.slice(4).map(([label, url]) => ({ label, url })),
  slug: `${index + 1}-${row[0].toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
}));

export type Project = (typeof projects)[number];
