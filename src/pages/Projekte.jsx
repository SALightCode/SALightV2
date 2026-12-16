import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BookOpen } from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import { journalProjects } from "../data/journalProjects.js";
import "../styles/projekte.css";

// Bilder werden aus Pages CMS als Markdown zwischen Textabsätzen eingefügt.
// Markdown wird als React-Komponenten gerendert (kein unsicheres HTML nötig).
const markdownComponents = {
  img: ({ node, ...props }) => (
    <img {...props} loading="lazy" decoding="async" alt={props.alt || "Projektaufnahme"} />
  ),
  a: ({ node, href, ...props }) => (
    <a
      href={href}
      {...props}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    />
  ),
};

function relativePosition(index, selected, total) {
  const offset = (index - selected + total) % total;
  if (offset === 0) return "center";
  if (offset === 1) return "right";
  if (offset === total - 1) return "left";
  return "hidden";
}

export default function Projekte() {
  const [selected, setSelected] = useState(0);
  const topRef = useRef(null);
  const articleRef = useRef(null);
  const touchStart = useRef(null);

  const total = journalProjects.length;
  const current = journalProjects[selected];
  const rotate = (direction) => setSelected((value) => (value + direction + total) % total);

  const scrollTo = (ref) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ref.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(delta) > 55) {
      event.preventDefault();
      rotate(delta > 0 ? -1 : 1);
    }
  };

  if (total === 0) {
    return (
      <PageShell>
        <section className="journal-page journal-empty journal-container">
          <h1>Projekte & Know-how</h1>
          <p>Aktuell sind noch keine Projekte veröffentlicht.</p>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="journal-page" ref={topRef}>
        <section className="journal-hero journal-container" aria-labelledby="journal-title">
          <p className="journal-eyebrow">SALight / Hinter den Kulissen</p>
          <h1 id="journal-title">
            Projekte. Ideen.
            <span>Know-how.</span>
          </h1>
          <p className="journal-lead">
            Eigenbauten aus der Freizeit, technische Experimente und Erfahrungen aus der Veranstaltungstechnik –
            hier dokumentiere ich, was mich beschäftigt und was ich dabei lerne.
          </p>
        </section>

        <section className="journal-browser" aria-label="Projekt auswählen">
          <div className="journal-browser-heading journal-container">
            <div>
              <span className="journal-small-label">01 / Projekt auswählen</span>
              <h2>Entdecke meine Projekte</h2>
            </div>
            <span className="journal-count">{String(selected + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          </div>

          <div
            className="journal-carousel-stage"
            onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
            onTouchEnd={onTouchEnd}
          >
            {journalProjects.map((project, index) => {
              const position = relativePosition(index, selected, total);
              const active = position === "center";
              return (
                <button
                  key={project.id}
                  type="button"
                  className={`journal-project-card journal-project-card--${position} journal-project-card--${project.accent}`}
                  aria-label={active ? `${project.title}: Artikel lesen` : `${project.title}: auswählen`}
                  aria-hidden={position === "hidden"}
                  tabIndex={position === "hidden" ? -1 : 0}
                  onClick={() => active ? scrollTo(articleRef) : setSelected(index)}
                >
                  {project.cover && (
                    <img className="journal-card-image" src={project.cover} alt="" loading="lazy" />
                  )}
                  <span className="journal-card-art" aria-hidden="true" />
                  <span className="journal-card-body">
                    <span className="journal-card-category">{project.category}</span>
                    <strong>{project.title}</strong>
                    <span className="journal-card-subtitle">{project.subtitle}</span>
                    <span className="journal-card-read">{active ? "Artikel öffnen" : "Projekt auswählen"}<ArrowRight size={17} /></span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="journal-carousel-actions">
            <button type="button" className="journal-arrow" onClick={() => rotate(-1)} aria-label="Vorheriges Projekt">
              <ArrowLeft size={22} />
            </button>
            <div className="journal-dots" aria-label="Aktuelles Projekt">
              {journalProjects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  className={index === selected ? "journal-dot journal-dot--active" : "journal-dot"}
                  onClick={() => setSelected(index)}
                  aria-label={`Projekt ${index + 1}: ${project.title}`}
                  aria-current={index === selected ? "true" : undefined}
                />
              ))}
            </div>
            <button type="button" className="journal-arrow" onClick={() => rotate(1)} aria-label="Nächstes Projekt">
              <ArrowRight size={22} />
            </button>
          </div>
          <button type="button" className="journal-read-button" onClick={() => scrollTo(articleRef)}>
            Ausgewählten Artikel lesen <ArrowDown size={18} />
          </button>
        </section>

        <section className="journal-article-section journal-container" ref={articleRef} aria-live="polite">
          <div className="journal-article-divider">
            <span className="journal-small-label">02 / Der Artikel</span>
            <span className="journal-article-status"><BookOpen size={16} /> {current.status}</span>
          </div>

          <article className="journal-article" key={current.id}>
            <header className="journal-article-header">
              <p className="journal-article-category">{current.category}</p>
              <h2>{current.title}</h2>
              <p className="journal-article-intro">{current.subtitle}</p>
              <div className="journal-tags">
                {current.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </header>

            {current.cover && (
              <img className="journal-article-cover" src={current.cover} alt={`Projektbild: ${current.title}`} loading="lazy" />
            )}

            <div className="journal-article-layout">
              <div className="journal-article-body">
                <div className="journal-article-chapter journal-markdown">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                    {current.body}
                  </ReactMarkdown>
                </div>
              </div>

              <aside className="journal-facts" aria-label="Projektinformationen">
                <h3>Projekt auf einen Blick</h3>
                {current.facts.map(([label, value]) => (
                  <div key={label} className="journal-fact-row">
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </aside>
            </div>
          </article>

          <div className="journal-back-wrap">
            <button type="button" className="journal-back-button" onClick={() => scrollTo(topRef)}>
              <ArrowUp size={18} /> Anderes Projekt auswählen
            </button>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
