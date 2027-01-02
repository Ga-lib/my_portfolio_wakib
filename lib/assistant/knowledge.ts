// Turns the portfolio data into small text pieces the assistant can search.
// Everything comes from data/portfolio.ts, so editing that file updates the answers.
import {
  about, achievements, activities, certifications, education, experiences,
  personal, projects, skillGroups, stats,
} from "../../data/portfolio.ts";

export interface Chunk {
  title: string;
  text: string;
}

const lines = (...parts: (string | undefined | false)[]) => parts.filter(Boolean).join("\n");

// Facts sent with every question, so broad questions can always be answered.
export function coreFacts(): string {
  return lines(
    `Name: ${personal.name}. Role: ${personal.role} (${personal.tagline}).`,
    `Location: ${personal.location}. Availability: ${personal.availability}.`,
    `Email: ${personal.email}. Phone: ${personal.phone}.`,
    `GitHub: ${personal.github} LinkedIn: ${personal.linkedin} CV: ${personal.resumeUrl}`,
    `Summary: ${personal.bio}`,
    about.story,
    `Headline numbers: ${stats.map((s) => `${s.label}: ${s.value}`).join("; ")}.`,
    `Education: ${education.degree}, ${education.school}, ${education.date}. ${education.details}`,
    `Work: ${experiences.map((e) => `${e.role} at ${e.company} (${e.period})`).join("; ")}.`,
    `All ${projects.length} projects (title [category]): ${projects.map((p) => `${p.title} [${p.category}]`).join("; ")}.`,
  );
}

export function buildChunks(): Chunk[] {
  return [
    ...projects.map((p) => ({
      title: `Project: ${p.title}`,
      text: lines(
        `Project: ${p.title} (${p.category}, ${p.year})`,
        p.longDescription || p.description,
        `Technologies: ${p.tags.join(", ")}`,
        p.metrics && `Results: ${p.metrics}`,
        p.githubUrl && `Code: ${p.githubUrl}`,
        p.liveUrl && `${p.liveLabel ?? "Live demo"}: ${p.liveUrl}`,
      ),
    })),
    ...skillGroups.map((g) => ({
      title: `Skills: ${g.category}`,
      text: `Skills, ${g.category}: ${g.skills.join(", ")}`,
    })),
    ...experiences.map((e) => ({
      title: `Experience: ${e.role}`,
      text: lines(`Experience: ${e.role} at ${e.company} (${e.period}). ${e.type}`, ...e.bullets),
    })),
    ...achievements.map((a) => ({
      title: `Achievement: ${a.title}`,
      text: lines(
        `Achievement: ${a.title}, ${a.award}, ${a.event} (${a.date}, ${a.location})`,
        a.organisers,
        `${a.team}. Project: ${a.project}. Role: ${a.role}`,
        a.summary,
        ...a.highlights,
        ...a.links.map((l) => `${l.label}: ${l.url}`),
      ),
    })),
    {
      title: "Activities and competitions",
      text: lines("Activities and competitions:", ...activities.map((a) => `${a.title}, ${a.org}. ${a.description}`)),
    },
    {
      title: "Certifications",
      text: lines("Certifications:", ...certifications.map((c) => `${c.name}, ${c.issuer} ${c.year}${c.url ? ` (${c.url})` : ""}`)),
    },
  ];
}
