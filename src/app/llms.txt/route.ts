import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import projects from "@/data/projects";

export function GET() {
  const projectLines = projects.map((p) => {
    const source = p.github ? ` (código: ${p.github})` : "";
    return `- [${p.title}](${p.live}): ${p.category}${source}`;
  });

  const experience = EXPERIENCE.flatMap((e) => [
    `### ${e.title}, ${e.company}`,
    e.periods.map((p) => `${p.start} - ${p.end}`).join(", "),
    "",
    ...e.description.map((d) => `- ${d}`),
    "",
  ]);

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Projetos",
    "",
    ...projectLines,
    "",
    "## Experiência",
    "",
    ...experience,
    `- [Currículo](${config.site}/NatanKonig.pdf)`,
    "",
    "## Contato",
    "",
    `- Email: ${config.email.replace("@", "(at)")}`,
    `- Formulário de contato: ${config.site}/#contact`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
