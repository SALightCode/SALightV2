/*
 * SALight – Projektjournal aus Pages-CMS-Markdown.
 * Seiten werden bei jedem Vercel-Build aus content/projekte/*.md geladen.
 * Neue Artikel/Bilder später nur noch im Pages-CMS-Browsereditor bearbeiten.
 */
import frontMatter from "front-matter";

const files = import.meta.glob("../../content/projekte/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

const allowedAccents = new Set(["green", "blue", "violet"]);

export const journalProjects = Object.entries(files)
  .map(([path, raw]) => {
    const { attributes, body } = frontMatter(raw);
    const id = path.split("/").pop().replace(/\.md$/, "");
    const facts = Array.isArray(attributes.facts)
      ? attributes.facts
          .filter((item) => item && item.label && item.value)
          .map(({ label, value }) => [String(label), String(value)])
      : [];

    return {
      id,
      title: String(attributes.title || id),
      category: String(attributes.category || "Projekt"),
      subtitle: String(attributes.subtitle || ""),
      status: String(attributes.status || ""),
      accent: allowedAccents.has(attributes.accent)
        ? attributes.accent
        : "green",
      cover: typeof attributes.cover === "string" && attributes.cover.trim()
        ? attributes.cover.trim()
        : null,
      order: Number.isFinite(Number(attributes.order))
        ? Number(attributes.order)
        : 100,
      published: attributes.published !== false,
      tags: Array.isArray(attributes.tags)
        ? attributes.tags.filter(Boolean).map(String)
        : [],
      facts,
      body: String(body || ""),
    };
  })
  .filter((project) => project.published)
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, "de"));
