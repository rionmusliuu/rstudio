import { motion } from "framer-motion";
import type { Lang } from "./Nav";

const T: Record<Lang, { kicker: string; title: string; items: { n: string; l: string }[] }> = {
  sq: {
    kicker: "Në numra",
    title: "Tri vite. Një filozofi.",
    items: [
      { n: "40+", l: "Projekte të realizuara" },
      { n: "2022", l: "Viti i fillimit" },
      { n: "3", l: "Gjuhë të punës" },
      { n: "100%", l: "Përkushtim ndaj detajit" },
    ],
  },
  en: {
    kicker: "In numbers",
    title: "Three years. One philosophy.",
    items: [
      { n: "40+", l: "Projects delivered" },
      { n: "2022", l: "Founded" },
      { n: "3", l: "Working languages" },
      { n: "100%", l: "Devotion to detail" },
    ],
  },
  de: {
    kicker: "In Zahlen",
    title: "Drei Jahre. Eine Philosophie.",
    items: [
      { n: "40+", l: "Realisierte Projekte" },
      { n: "2022", l: "Gegründet" },
      { n: "3", l: "Arbeitssprachen" },
      { n: "100%", l: "Hingabe zum Detail" },
    ],
  },
};

export function Stats({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section className="relative py-32 md:py-44 px-6 lg:px-12 bg-background">
      <div className="mx-auto max-w-[1500px]">
        <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">— {t.kicker}</p>
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground max-w-4xl mb-20">{t.title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
          {t.items.map((it, i) => (
            <motion.div
              key={it.l}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.1 }}
              className="bg-background p-10 md:p-14"
            >
              <p className="font-display text-6xl md:text-7xl lg:text-8xl text-foreground tracking-tight">{it.n}</p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{it.l}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
