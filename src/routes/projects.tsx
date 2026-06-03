import { createFileRoute, Link, Outlet, useChildMatches } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Nav, type Lang } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PROJECTS, type Category } from "@/data/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — R Studio Architecture & Interior Design" },
      { name: "description", content: "Selected works by R Studio — architecture, interior design, 3D visualization and concept development projects across Kosovo." },
    ],
  }),
  component: ProjectsPage,
});

const CATEGORIES: Array<Category | "All"> = ["All", "Architecture", "Interior", "Exterior", "Concept"];

const CATEGORY_LABELS: Record<Lang, Record<Category | "All", string>> = {
  en: { All: "All", Architecture: "Architecture", Interior: "Interior", Exterior: "Exterior", Concept: "Concept" },
  sq: { All: "Të Gjitha", Architecture: "Arkitekturë", Interior: "Brendshme", Exterior: "Jashtme", Concept: "Koncept" },
  de: { All: "Alle", Architecture: "Architektur", Interior: "Innen", Exterior: "Außen", Concept: "Konzept" },
};

const T: Record<Lang, { kicker: string; title: string; sub: string; viewProject: string }> = {
  en: { kicker: "Selected Works", title: "Projects", sub: "A curated portfolio of architecture, interior design, and 3D visualization projects.", viewProject: "View Project" },
  sq: { kicker: "Punët e Zgjedhura", title: "Projektet", sub: "Një portfolio i zgjedhur i projekteve të arkitekturës, dizajnit të brendshëm dhe vizualizimit 3D.", viewProject: "Shiko Projektin" },
  de: { kicker: "Ausgewählte Arbeiten", title: "Projekte", sub: "Ein kuratiertes Portfolio aus Architektur-, Innendesign- und 3D-Visualisierungsprojekten.", viewProject: "Projekt ansehen" },
};

function ProjectsPage() {
  const [lang, setLang] = useState<Lang>("sq");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const t = T[lang];
  const cats = CATEGORY_LABELS[lang];
  const childMatches = useChildMatches();

  const filtered = activeCategory === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory);

  if (childMatches.length > 0) {
    return <Outlet />;
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav lang={lang} setLang={setLang} />

      <section className="pt-40 pb-20 px-6 lg:px-12 bg-background">
        <div className="mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">— {t.kicker}</p>
            <h1 className="font-display text-7xl md:text-9xl lg:text-[12rem] text-foreground tracking-tight leading-[0.85]">
              {t.title}
            </h1>
            <p className="mt-8 text-base text-muted-foreground max-w-lg leading-relaxed">{t.sub}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 flex flex-wrap gap-3"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-foreground text-ivory"
                    : "border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                {cats[cat]}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="pb-32 px-6 lg:px-12">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                layout
              >
                <Link
                  to="/projects/$id"
                  params={{ id: project.id }}
                  className="group block relative overflow-hidden rounded-sm bg-card aspect-[4/5]"
                >
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="absolute inset-x-0 bottom-0 p-8 translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-ivory/60">{project.category} · {project.year}</p>
                    <h2 className="mt-2 font-display text-3xl md:text-4xl text-ivory tracking-tight">{project.title}</h2>
                    <p className="mt-2 text-sm text-ivory/70 leading-relaxed line-clamp-2 max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-700">
                      {project.description}
                    </p>
                    <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/80">{t.viewProject}</span>
                      <span className="text-ivory/80">→</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </main>
  );
}
