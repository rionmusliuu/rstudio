import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Nav, type Lang } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
const LOGO_URL = "/logo.png";
const INTERIOR_URL = "/interior.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Riola Musliu · R Studio" },
      { name: "description", content: "Riola Musliu is the founder and architect of R Studio. A graduate of UBT Kosovo, she brings a minimalist, elegant approach to architecture and interior design." },
    ],
  }),
  component: AboutPage,
});

const T: Record<Lang, {
  kicker: string;
  title: string;
  intro: string;
  paragraphs: string[];
  sig: string;
  facts: [string, string][];
  tools: string;
  toolsList: string[];
  philosophy: string;
  philosophyQuote: string;
  workTogether: string;
}> = {
  en: {
    kicker: "About the Founder",
    title: "Riola Musliu",
    intro: "Architect · Interior Designer · Founder of R Studio",
    paragraphs: [
      "Riola Musliu is an architect and the founder of R Studio, a design practice based in Gjilan, Kosovo. She graduated from UBT – University for Business and Technology, where she completed her Bachelor's degree in Architecture and Spatial Planning in October 2025.",
      "Born on November 23, 2002, Riola developed her passion for architecture and space at an early age. Her academic journey, which began in October 2022, gave her a rigorous foundation in architectural thinking — from structural systems and urban theory to material culture and the phenomenology of space.",
      "Throughout her studies and early professional work, Riola has developed deep expertise in contemporary interior design, working on projects that combine refined aesthetics with the functional demands of modern living. She approaches each project as a unique opportunity to create something that resonates emotionally while working beautifully in practice.",
      "Her design philosophy is rooted in restraint. She believes that architecture should disappear into living — that the best spaces are those where you feel the care taken but never see the effort. Light, materiality, and proportion are her primary tools.",
      "R Studio is the expression of this philosophy: a practice committed to creating architecture and interiors that are minimal, warm, and enduring.",
    ],
    sig: "Founder & Architect",
    facts: [
      ["Born", "November 23, 2002"],
      ["University", "UBT — Pristina, Kosovo"],
      ["Degree", "Bachelor in Architecture & Spatial Planning"],
      ["Graduated", "October 2025"],
      ["Based in", "Gjilan, Kosovo"],
      ["Languages", "Albanian · English · German"],
    ],
    tools: "Tools & Software",
    toolsList: ["AutoCAD", "Revit", "SketchUp", "Rhino 3D", "3ds Max", "V-Ray", "Lumion", "Adobe Photoshop", "Adobe Illustrator", "InDesign"],
    philosophy: "Studio Philosophy",
    philosophyQuote: "Architecture is not just space — it's how light, material and silence come together to create feeling.",
    workTogether: "Work Together",
  },
  sq: {
    kicker: "Rreth Themelueses",
    title: "Riola Musliu",
    intro: "Arkitekte · Dizajnere e Brendshme · Themeluese e R Studio",
    paragraphs: [
      "Riola Musliu është arkitekte dhe themeluese e R Studio, një studio dizajni me bazë në Gjilan, Kosovë. Ajo është diplomuar në UBT – University for Business and Technology, ku ka përfunduar studimet Bachelor në Arkitekturë dhe Planifikim Hapësinor në Tetor 2025.",
      "E lindur më 23 Nëntor 2002, Riola zhvilloi pasionin për arkitekturën dhe hapësirën që në moshë të re. Rrugëtimi i saj akademik, që nisi në Tetor 2022, i dha një bazë të fortë në mendimin arkitektonik.",
      "Gjatë studimeve dhe punës së hershme profesionale, Riola ka zhvilluar ekspertizë të thellë në dizajnin e brendshëm bashkëkohor, duke punuar në projekte që kombinojnë estetikën e rafinuar me kërkesat funksionale të jetesës moderne.",
      "Filozofia e saj e dizajnit bazohet në moderim. Ajo beson se arkitektura duhet të zhduket në jetesë — se hapësirat më të mira janë ato ku ndjen kujdesin e marrë por nuk sheh kurrë përpjekjen.",
      "R Studio është shprehja e kësaj filozofie: një praktikë e angazhuar për të krijuar arkitekturë dhe ambiente të brendshme që janë minimale, të ngrohta dhe të qëndrueshme.",
    ],
    sig: "Themeluese & Arkitekte",
    facts: [
      ["Lindur", "23 Nëntor 2002"],
      ["Universiteti", "UBT — Prishtinë, Kosovë"],
      ["Diploma", "Bachelor në Arkitekturë"],
      ["Diplomimi", "Tetor 2025"],
      ["Bazuar në", "Gjilan, Kosovë"],
      ["Gjuhët", "Shqip · Anglisht · Gjermanisht"],
    ],
    tools: "Mjetet & Softueri",
    toolsList: ["AutoCAD", "Revit", "SketchUp", "Rhino 3D", "3ds Max", "V-Ray", "Lumion", "Adobe Photoshop", "Adobe Illustrator", "InDesign"],
    philosophy: "Filozofia e Studios",
    philosophyQuote: "Arkitektura nuk është vetëm hapësirë — është mënyra se si drita, materiali dhe heshtja takohen për të krijuar ndjenjë.",
    workTogether: "Bashkëpuno",
  },
  de: {
    kicker: "Über die Gründerin",
    title: "Riola Musliu",
    intro: "Architektin · Innendesignerin · Gründerin von R Studio",
    paragraphs: [
      "Riola Musliu ist Architektin und Gründerin von R Studio, einer Designpraxis mit Sitz in Gjilan, Kosovo. Sie schloss ihr Bachelor-Studium in Architektur und Raumplanung an der UBT – University for Business and Technology im Oktober 2025 ab.",
      "Geboren am 23. November 2002, entwickelte Riola schon früh ihre Leidenschaft für Architektur. Ihr akademischer Weg, der im Oktober 2022 begann, legte eine solide Grundlage in architektonischem Denken.",
      "Während ihres Studiums und ihrer frühen Berufspraxis entwickelte Riola tiefe Expertise im zeitgenössischen Innendesign und arbeitete an Projekten, die verfeinerte Ästhetik mit den funktionalen Anforderungen des modernen Lebens verbinden.",
      "Ihre Designphilosophie wurzelt in Zurückhaltung. Sie glaubt, dass Architektur im Leben verschwinden sollte — dass die besten Räume jene sind, bei denen man die Sorgfalt spürt, aber nie die Mühe sieht.",
      "R Studio ist der Ausdruck dieser Philosophie: eine Praxis, die sich der Schaffung minimaler, warmer und dauerhafter Architektur und Innenräume verschrieben hat.",
    ],
    sig: "Gründerin & Architektin",
    facts: [
      ["Geboren", "23. November 2002"],
      ["Universität", "UBT — Pristina, Kosovo"],
      ["Abschluss", "Bachelor in Architektur"],
      ["Graduierung", "Oktober 2025"],
      ["Ansässig in", "Gjilan, Kosovo"],
      ["Sprachen", "Albanisch · Englisch · Deutsch"],
    ],
    tools: "Tools & Software",
    toolsList: ["AutoCAD", "Revit", "SketchUp", "Rhino 3D", "3ds Max", "V-Ray", "Lumion", "Adobe Photoshop", "Adobe Illustrator", "InDesign"],
    philosophy: "Studio-Philosophie",
    philosophyQuote: "Architektur ist nicht nur Raum — sie ist, wie Licht, Material und Stille zusammenkommen, um Gefühl zu schaffen.",
    workTogether: "Zusammenarbeiten",
  },
};

function AboutPage() {
  const [lang, setLang] = useState<Lang>("sq");
  const t = T[lang];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const markY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav lang={lang} setLang={setLang} />

      <section className="pt-44 pb-0 px-6 lg:px-12">
        <div className="mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">— {t.kicker}</p>
            <h1 className="font-display text-7xl md:text-9xl lg:text-[11rem] text-foreground tracking-tight leading-[0.85]">
              {t.title}
            </h1>
            <p className="mt-6 text-sm uppercase tracking-[0.25em] text-muted-foreground">{t.intro}</p>
          </motion.div>
        </div>
      </section>

      <section ref={ref} className="relative py-24 md:py-32 px-6 lg:px-12 overflow-hidden">
        <motion.img
          src={LOGO_URL}
          alt=""
          style={{ y: markY }}
          className="pointer-events-none absolute -right-20 top-0 h-full w-auto opacity-[0.04] mix-blend-multiply"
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
              style={{ y: imgY }}
              src={INTERIOR_URL}
              alt="Riola Musliu — R Studio"
              className="absolute inset-0 h-[125%] w-full object-cover"
            />
          </motion.div>

          <div className="lg:col-span-7 space-y-6">
            {t.paragraphs.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.9, delay: i * 0.08 }}
                className="text-base md:text-lg text-muted-foreground leading-[1.9]"
              >
                {para}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="pt-8 grid grid-cols-2 md:grid-cols-3 gap-px bg-border"
            >
              {t.facts.map(([k, v]) => (
                <div key={k} className="bg-background p-5 md:p-6">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{k}</p>
                  <p className="mt-2 font-display text-lg md:text-xl text-foreground leading-tight">{v}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="pt-4"
            >
              <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">— {t.tools}</p>
              <div className="flex flex-wrap gap-2">
                {t.toolsList.map((tool) => (
                  <span key={tool} className="px-4 py-2 bg-card border border-border rounded-full text-[11px] uppercase tracking-[0.15em] text-foreground">
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.7 }}
              className="flex items-center gap-5 pt-4"
            >
              <img src={LOGO_URL} alt="R Studio" className="h-12 w-auto mix-blend-multiply" />
              <div>
                <p className="font-display text-2xl text-foreground">Riola Musliu</p>
                <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mt-1">{t.sig}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 md:py-44 px-6 lg:px-12 bg-foreground text-ivory">
        <div className="mx-auto max-w-[1500px]">
          <p className="text-[10px] uppercase tracking-[0.5em] text-ivory/50 mb-12">— {t.philosophy}</p>
          <blockquote className="font-display text-4xl md:text-6xl lg:text-7xl text-ivory leading-[1.2] max-w-5xl tracking-tight">
            "{t.philosophyQuote}"
          </blockquote>
          <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-8">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 rounded-full border border-ivory/40 px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-ivory hover:bg-ivory hover:text-foreground transition-all duration-500"
            >
              View Projects <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-ivory text-foreground px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-ivory/90 transition-all duration-500"
            >
              {t.workTogether} <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </main>
  );
}
