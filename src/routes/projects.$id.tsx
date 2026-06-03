import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Nav, type Lang } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { getProjectById, PROJECTS } from "@/data/projects";

export const Route = createFileRoute("/projects/$id")({
  head: ({ params }) => {
    const project = getProjectById(params.id);
    return {
      meta: [
        { title: project ? `${project.title} — R Studio` : "Project — R Studio" },
        { name: "description", content: project?.description ?? "Architecture and interior design project by R Studio." },
      ],
    };
  },
  loader: ({ params }) => {
    const project = getProjectById(params.id);
    if (!project) throw notFound();
    return project;
  },
  component: ProjectDetailPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-background px-6 text-center">
      <div>
        <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-4">404</p>
        <h1 className="font-display text-6xl text-foreground">Project not found</h1>
        <p className="mt-4 text-muted-foreground">This project doesn't exist or has been removed.</p>
        <Link to="/projects" className="mt-8 inline-flex items-center gap-3 rounded-full border border-foreground px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-foreground hover:bg-foreground hover:text-ivory transition-all duration-500">
          All projects <span>→</span>
        </Link>
      </div>
    </div>
  ),
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const [lang, setLang] = useState<Lang>("sq");
  const [activeImg, setActiveImg] = useState(0);

  const otherProjects = PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);

  const T: Record<Lang, { back: string; services: string; location: string; year: string; category: string; more: string }> = {
    en: { back: "All Projects", services: "Services", location: "Location", year: "Year", category: "Category", more: "More Projects" },
    sq: { back: "Të Gjitha Projektet", services: "Shërbimet", location: "Lokacioni", year: "Viti", category: "Kategoria", more: "Projekte të Tjera" },
    de: { back: "Alle Projekte", services: "Leistungen", location: "Standort", year: "Jahr", category: "Kategorie", more: "Weitere Projekte" },
  };
  const t = T[lang];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav lang={lang} setLang={setLang} />

      <section className="relative h-[75vh] overflow-hidden bg-foreground">
        <motion.img
          src={project.gallery[activeImg] ?? project.imageUrl}
          alt={project.title}
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
        <div className="absolute inset-x-0 bottom-0 px-6 lg:px-12 pb-14 max-w-[1500px] mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-[10px] uppercase tracking-[0.4em] text-ivory/70 mb-3"
          >
            {project.category} · {project.year} · {project.location}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl text-ivory tracking-tight leading-[0.9]"
          >
            {project.title}
          </motion.h1>
        </div>
      </section>

      {project.gallery.length > 1 && (
        <section className="px-6 lg:px-12 py-6 bg-card border-b border-border">
          <div className="mx-auto max-w-[1500px] flex gap-3 overflow-x-auto">
            {project.gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`flex-shrink-0 h-20 w-28 overflow-hidden rounded-sm transition-all duration-300 ${
                  activeImg === i ? "ring-2 ring-foreground opacity-100" : "opacity-50 hover:opacity-75"
                }`}
              >
                <img src={img} alt={`${project.title} ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="py-24 md:py-32 px-6 lg:px-12">
        <div className="mx-auto max-w-[1500px] grid lg:grid-cols-12 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-7"
          >
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-medium mb-8">
              {project.description}
            </p>
            <div className="space-y-6">
              {project.longDescription.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="text-base text-muted-foreground leading-[1.9]"
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 space-y-0"
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors mb-10"
            >
              <span>←</span> {t.back}
            </Link>

            {[
              [t.category, project.category],
              [t.year, project.year],
              [t.location, project.location],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-border py-6">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</p>
                <p className="mt-2 font-display text-2xl text-foreground">{value}</p>
              </div>
            ))}

            <div className="border-t border-border py-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">{t.services}</p>
              <div className="flex flex-wrap gap-2">
                {project.services.map((s) => (
                  <span key={s} className="px-4 py-2 bg-card border border-border rounded-full text-[11px] uppercase tracking-[0.2em] text-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-foreground text-ivory px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-taupe transition-colors duration-500"
              >
                Start a project
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {otherProjects.length > 0 && (
        <section className="pb-32 px-6 lg:px-12 bg-card">
          <div className="mx-auto max-w-[1500px]">
            <div className="flex items-end justify-between py-16 border-b border-border mb-10">
              <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">— {t.more}</p>
              <Link
                to="/projects"
                className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground transition-colors"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {otherProjects.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.08 }}
                >
                  <Link
                    to="/projects/$id"
                    params={{ id: p.id }}
                    className="group block relative overflow-hidden rounded-sm aspect-[4/5] bg-background"
                  >
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-ivory/60">{p.category} · {p.year}</p>
                      <h3 className="mt-1 font-display text-2xl md:text-3xl text-ivory tracking-tight">{p.title}</h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer lang={lang} />
    </main>
  );
}
