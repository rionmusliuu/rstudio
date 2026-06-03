import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import type { Lang } from "./Nav";

const T: Record<Lang, { kicker: string; title: string; more: string; items: { n: string; h: string; b: string }[] }> = {
  sq: {
    kicker: "Çfarë ofrojmë",
    title: "Shërbimet",
    more: "Të Gjitha Shërbimet",
    items: [
      { n: "01", h: "Arkitekturë", b: "Vila, banesa dhe hapësira komerciale të projektuara me përkushtim ndaj formës dhe dritës." },
      { n: "02", h: "Dizajn i Brendshëm", b: "Hapësira të qeta, materiale të ngrohta — çdo detaj i menduar me kujdes." },
      { n: "03", h: "Vizualizim 3D", b: "Renderime fotorealiste që tregojnë projektin para se të ndërtohet." },
      { n: "04", h: "Konsulencë", b: "Bashkëpunim afatgjatë me klientët gjatë gjithë procesit." },
    ],
  },
  en: {
    kicker: "What we offer",
    title: "Services",
    more: "All Services",
    items: [
      { n: "01", h: "Architecture", b: "Villas, residences and commercial spaces designed around form and light." },
      { n: "02", h: "Interior Design", b: "Quiet spaces, warm materials — every detail carefully considered." },
      { n: "03", h: "3D Visualization", b: "Photoreal renderings that show the project before it is built." },
      { n: "04", h: "Consultancy", b: "Long-term collaboration with clients throughout the process." },
    ],
  },
  de: {
    kicker: "Was wir bieten",
    title: "Leistungen",
    more: "Alle Leistungen",
    items: [
      { n: "01", h: "Architektur", b: "Villen, Wohnungen und Geschäftsräume — Form und Licht im Mittelpunkt." },
      { n: "02", h: "Innendesign", b: "Ruhige Räume, warme Materialien — jedes Detail bedacht." },
      { n: "03", h: "3D-Visualisierung", b: "Fotorealistische Renderings vor dem Bau." },
      { n: "04", h: "Beratung", b: "Langfristige Zusammenarbeit über den gesamten Prozess hinweg." },
    ],
  },
};

export function HomeServices({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section id="services" className="relative py-32 md:py-44 px-6 lg:px-10 bg-secondary/40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">— {t.kicker}</p>
            <h2 className="font-display text-5xl md:text-7xl text-foreground">{t.title}</h2>
          </div>
          <Link
            to="/services"
            className="group inline-flex items-center gap-3 rounded-full border border-foreground/30 px-7 py-3.5 text-[11px] uppercase tracking-[0.3em] text-foreground hover:bg-foreground hover:text-ivory transition-all duration-500 self-start md:self-auto"
          >
            {t.more}
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-px bg-border">
          {t.items.map((it, i) => (
            <motion.div
              key={it.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: i * 0.1 }}
              className="group bg-background p-10 md:p-14 hover:bg-card transition-colors duration-700"
            >
              <span className="font-display text-sm text-accent tracking-widest">{it.n}</span>
              <h3 className="mt-4 font-display text-3xl md:text-4xl text-foreground">{it.h}</h3>
              <p className="mt-5 text-sm text-muted-foreground leading-relaxed max-w-sm">{it.b}</p>
              <div className="mt-8 h-px w-10 bg-accent group-hover:w-24 transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
