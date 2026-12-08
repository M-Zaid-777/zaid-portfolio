import { byteLegions } from "@/data/site";

export function ProjectClient({ client }: { client: string }) {
  const [company] = client.split(" · ", 1);
  if (company !== byteLegions.name) return client;

  return <>
    <a className="inline! underline" href={byteLegions.url} target="_blank" rel="noopener noreferrer">{company}</a>
    {client.slice(company.length)}
  </>;
}
