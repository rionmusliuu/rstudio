import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Lang } from "./Nav";

const T: Record<Lang, { kicker: string; title: string; sub: string }> = {
  sq: { kicker: "Punët e Përzgjedhura", title: "Projekte", sub: "Hapësira ku drita, tekstura dhe heshtja takohen." },
  en: { kicker: "Selected Works", title: "Projects", sub: "Spaces where light, texture and silence meet." },
  de: { kicker: "Ausgewählte Arbeiten", title: "Projekte", sub: "Räume, in denen Licht, Textur und Stille zusammenkommen." },
};

const PROJECTS = [
  { src: "/interior.jpg", title: "Aria Residence", meta: "Interior · 2024", span: "lg:col-span-7 lg:row-span-2 aspect-[4/3]" },
  { src: "/koridor.jpg", title: "Arch Corridor", meta: "Architecture · 2024", span: "lg:col-span-5 aspect-[3/4]" },
  { src: "/shkallt.jpg", title: "Soft Spiral", meta: "Interior · 2023", span: "lg:col-span-5 aspect-[3/4]" },
  { src: "/plan.jpg", title: "Villa Layout", meta: "Architecture · 2024", span: "lg:col-span-7 aspect-[16/10]" },
];

function Card({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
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
      className={`group relative overflow-hidden rounded-sm bg-card ${p.span}`}
    >
      <motion.img
        src={p.src}
        alt={p.title}
        style={{ y }}
        loading="lazy"
        className="absolute inset-0 h-[125%] w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.08]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-ivory translate-y-3 group-hover:translate-y-0 transition-transform duration-700">
        <p className="text-[10px] uppercase tracking-[0.3em] text-ivory/70">{p.meta}</p>
        <h3 className="font-display text-3xl md:text-5xl mt-2 tracking-tight">{p.title}</h3>
      </div>
    </motion.div>
  );
}

export function Projects({ lang }: { lang: Lang }) {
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
          <p className="md:max-w-sm text-base text-muted-foreground leading-relaxed">{t.sub}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 auto-rows-auto">
          {PROJECTS.map((p, i) => (
            <Card key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
