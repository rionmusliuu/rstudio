import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { FEATURED_PROJECTS } from "@/data/projects";
import type { Lang } from "./Nav";

const T: Record<Lang, { kicker: string; title: string; sub: string; viewAll: string; viewProject: string }> = {
  sq: { kicker: "Punët e Zgjedhura", title: "Projektet", sub: "Hapësira ku drita, tekstura dhe heshtja takohen.", viewAll: "Shiko Të Gjitha", viewProject: "Shiko Projektin" },
  en: { kicker: "Selected Works", title: "Projects", sub: "Spaces where light, texture and silence meet.", viewAll: "View All Projects", viewProject: "View Project" },
  de: { kicker: "Ausgewählte Arbeiten", title: "Projekte", sub: "Räume, in denen Licht, Textur und Stille zusammenkommen.", viewAll: "Alle ansehen", viewProject: "Projekt ansehen" },
};

function Card({ project, i }: { project: typeof FEATURED_PROJECTS[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.2, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-sm bg-card ${project.span ?? ""}`}
    >
      <Link to="/projects/$id" params={{ id: project.id }} className="block h-full">
        <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px]">
          <motion.img
            src={project.imageUrl}
            alt={project.title}
            style={{ y }}
            loading="lazy"
            className="absolute inset-0 h-[125%] w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/0 opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-ivory translate-y-3 group-hover:translate-y-0 transition-transform duration-700">
            <p className="text-[10px] uppercase tracking-[0.3em] text-ivory/70">{project.category} · {project.year}</p>
            <h3 className="font-display text-3xl md:text-5xl mt-2 tracking-tight">{project.title}</h3>
            <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/80">View →</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function FeaturedProjects({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section id="projects" className="relative py-32 md:py-44 px-6 lg:px-12 bg-background">
      <div className="mx-auto max-w-[1500px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-20 md:mb-28 flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">— {t.kicker}</p>
            <h2 className="font-display text-6xl md:text-8xl lg:text-9xl text-foreground tracking-tight">{t.title}</h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-5">
            <p className="md:max-w-sm text-base text-muted-foreground leading-relaxed">{t.sub}</p>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 rounded-full border border-foreground/30 px-7 py-3.5 text-[11px] uppercase tracking-[0.3em] text-foreground hover:bg-foreground hover:text-ivory transition-all duration-500"
            >
              {t.viewAll}
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 auto-rows-[420px]">
          {FEATURED_PROJECTS.map((p, i) => (
            <Card key={p.id} project={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
