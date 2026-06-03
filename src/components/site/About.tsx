import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
const INTERIOR_URL = "/interior.jpg";
const LOGO_URL = "/logo.png";
import type { Lang } from "./Nav";

const T: Record<Lang, { kicker: string; title: string; paragraphs: string[]; sig: string; facts: [string, string][] }> = {
  sq: {
    kicker: "Rreth Themelueses",
    title: "Riola Musliu",
    paragraphs: [
      "Riola Musliu është një arkitekte e diplomuar në UBT – University for Business and Technology, Kosovë, ku ka përfunduar studimet Bachelor në Arkitekturë dhe Planifikim Hapësinor.",
      "E lindur më 23 Nëntor 2002, Riola ka ndërtuar rrugëtimin e saj akademik dhe profesional me fokus në dizajnin arkitektonik modern dhe interior design-in bashkëkohor.",
      "Ajo ka filluar studimet në Tetor 2022 dhe ka përfunduar me sukses në Tetor 2025, duke fituar njohuri të thella në projektim arkitektonik, konceptim hapësinor dhe zhvillim të projekteve kreative.",
      "Gjatë formimit të saj profesional, Riola ka zhvilluar eksperiencë praktike në përdorimin e aplikacioneve të ndryshme të dizajnit dhe modelimit 3D, si dhe ka punuar në projekte të ndryshme të interior design, duke kombinuar estetikën me funksionalitetin.",
      "Sot, ajo qëndron pas brandit R Studio, ku synon të sjellë një qasje minimaliste, elegante dhe moderne në arkitekturë dhe dizajn të brendshëm.",
    ],
    sig: "Arkitekte e Themeluese",
    facts: [
      ["Lindur", "23 Nëntor 2002"],
      ["Universiteti", "UBT — Prishtinë"],
      ["Diplomimi", "Tetor 2025"],
      ["Bazuar në", "Gjilan, Kosovë"],
    ],
  },
  en: {
    kicker: "About the Founder",
    title: "Riola Musliu",
    paragraphs: [
      "Riola Musliu is an architect, a graduate of UBT – University for Business and Technology, Kosovo, where she completed her Bachelor's studies in Architecture and Spatial Planning.",
      "Born on November 23, 2002, Riola has built her academic and professional path with a focus on modern architectural design and contemporary interior design.",
      "She began her studies in October 2022 and successfully completed them in October 2025, gaining deep knowledge in architectural design, spatial conception and the development of creative projects.",
      "Throughout her professional formation, Riola has developed hands-on experience with a wide range of design and 3D modeling applications, and has worked on numerous interior design projects, combining aesthetics with functionality.",
      "Today she stands behind the R Studio brand, where she brings a minimalist, elegant and modern approach to architecture and interior design.",
    ],
    sig: "Founder & Architect",
    facts: [
      ["Born", "Nov 23, 2002"],
      ["University", "UBT — Prishtina"],
      ["Graduated", "October 2025"],
      ["Based in", "Gjilan, Kosovo"],
    ],
  },
  de: {
    kicker: "Über die Gründerin",
    title: "Riola Musliu",
    paragraphs: [
      "Riola Musliu ist Architektin und Absolventin der UBT – University for Business and Technology im Kosovo, wo sie ihren Bachelor in Architektur und Raumplanung abgeschlossen hat.",
      "Geboren am 23. November 2002, hat Riola ihren akademischen und beruflichen Weg mit Schwerpunkt auf moderner Architektur und zeitgemäßem Innendesign aufgebaut.",
      "Sie begann ihr Studium im Oktober 2022 und schloss es im Oktober 2025 erfolgreich ab — mit fundiertem Wissen in architektonischem Entwurf, räumlicher Konzeption und der Entwicklung kreativer Projekte.",
      "Während ihrer professionellen Entwicklung sammelte Riola praktische Erfahrung mit verschiedenen Design- und 3D-Modellierungsanwendungen und arbeitete an zahlreichen Interior-Design-Projekten, in denen Ästhetik und Funktionalität verschmelzen.",
      "Heute steht sie hinter der Marke R Studio, wo sie einen minimalistischen, eleganten und modernen Ansatz in Architektur und Innendesign verfolgt.",
    ],
    sig: "Gründerin & Architektin",
    facts: [
      ["Geboren", "23. Nov 2002"],
      ["Universität", "UBT — Prishtina"],
      ["Abschluss", "Oktober 2025"],
      ["Ansässig in", "Gjilan, Kosovo"],
    ],
  },
};

export function About({ lang }: { lang: Lang }) {
  const t = T[lang];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const markY = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <section id="about" ref={ref} className="relative py-40 md:py-56 px-6 lg:px-12 bg-card overflow-hidden">
      <motion.img
        src={LOGO_URL}
        alt=""
        style={{ y: markY }}
        className="pointer-events-none absolute -left-20 top-20 h-[60%] w-auto opacity-[0.05] mix-blend-multiply"
      />
      <div className="relative mx-auto max-w-[1500px] grid lg:grid-cols-12 gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start relative aspect-[3/4] overflow-hidden rounded-sm"
        >
          <motion.img
            style={{ y }}
            src={INTERIOR_URL}
            alt="R Studio interior"
            className="absolute inset-0 h-[125%] w-full object-cover"
          />
        </motion.div>

        <div className="lg:col-span-7">
          <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-6">— {t.kicker}</p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-display text-6xl md:text-8xl lg:text-9xl text-foreground tracking-tight leading-[0.9]"
          >
            {t.title}
          </motion.h2>
          <div className="mt-12 space-y-7 text-base md:text-lg text-muted-foreground leading-[1.8] max-w-2xl">
            {t.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.08 }}
              >
                {p}
              </motion.p>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 gap-px bg-border max-w-2xl">
            {t.facts.map(([k, v], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.07 }}
                className="bg-card p-6"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{k}</p>
                <p className="mt-2 font-display text-xl md:text-2xl text-foreground">{v}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 flex items-center gap-5">
            <img src={LOGO_URL} alt="" className="h-14 w-auto mix-blend-multiply" />
            <div>
              <p className="font-display text-2xl text-foreground">Riola Musliu</p>
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mt-1">{t.sig}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
