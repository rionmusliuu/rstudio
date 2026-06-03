import { motion } from "framer-motion";
import type { Lang } from "./Nav";

const T: Record<Lang, { kicker: string; title: string; steps: { n: string; h: string; b: string }[] }> = {
  sq: {
    kicker: "Si punojmë",
    title: "Procesi",
    steps: [
      { n: "01", h: "Dëgjojmë", b: "Çdo projekt nis me bisedën — kuptojmë jetën, ritmin dhe ëndrrat e klientit." },
      { n: "02", h: "Konceptojmë", b: "Skicat e para, vëllimet, drita. Hapësira lind si ide para se të bëhet plan." },
      { n: "03", h: "Vizualizojmë", b: "Renderime 3D fotorealiste që e bëjnë projektin të prekshëm." },
      { n: "04", h: "Realizojmë", b: "Mbikëqyrje në terren, materiale të zgjedhura, detaje që zgjasin." },
    ],
  },
  en: {
    kicker: "How we work",
    title: "Process",
    steps: [
      { n: "01", h: "Listen", b: "Every project begins with conversation — we understand the client's life, rhythm and dreams." },
      { n: "02", h: "Conceive", b: "First sketches, volumes, light. Space is born as an idea before it becomes a plan." },
      { n: "03", h: "Visualize", b: "Photoreal 3D renderings that make the project tangible." },
      { n: "04", h: "Realize", b: "On-site supervision, curated materials, details that endure." },
    ],
  },
  de: {
    kicker: "Unser Prozess",
    title: "Prozess",
    steps: [
      { n: "01", h: "Zuhören", b: "Jedes Projekt beginnt mit dem Gespräch — wir verstehen Leben, Rhythmus und Träume." },
      { n: "02", h: "Entwerfen", b: "Erste Skizzen, Volumen, Licht. Raum entsteht als Idee, bevor er Plan wird." },
      { n: "03", h: "Visualisieren", b: "Fotorealistische 3D-Renderings machen das Projekt greifbar." },
      { n: "04", h: "Realisieren", b: "Bauleitung, ausgewählte Materialien, Details, die bleiben." },
    ],
  },
};

export function Process({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section className="relative py-32 md:py-44 px-6 lg:px-12 bg-background">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-20 md:mb-28 max-w-3xl">
          <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">— {t.kicker}</p>
          <h2 className="font-display text-6xl md:text-8xl lg:text-9xl text-foreground tracking-tight">{t.title}</h2>
        </div>
        <div className="space-y-0">
          {t.steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-12 gap-6 items-baseline border-t border-border py-10 md:py-14 hover:bg-card transition-colors duration-700"
            >
              <span className="col-span-2 md:col-span-1 font-display text-2xl md:text-3xl text-accent">{s.n}</span>
              <h3 className="col-span-10 md:col-span-5 font-display text-4xl md:text-6xl text-foreground tracking-tight group-hover:translate-x-3 transition-transform duration-700">
                {s.h}
              </h3>
              <p className="col-span-12 md:col-span-5 md:col-start-8 text-base md:text-lg text-muted-foreground leading-relaxed">
                {s.b}
              </p>
            </motion.div>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
}
