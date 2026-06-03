import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Nav, type Lang } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — R Studio Architecture & Interior Design" },
      { name: "description", content: "R Studio offers architecture design, interior design, 3D visualization, and concept development services across Kosovo and beyond." },
    ],
  }),
  component: ServicesPage,
});

const T: Record<Lang, {
  kicker: string;
  title: string;
  sub: string;
  cta: string;
  process: string;
  processTitle: string;
  steps: { n: string; h: string; b: string }[];
  services: {
    n: string;
    title: string;
    description: string;
    points: string[];
  }[];
}> = {
  en: {
    kicker: "What We Offer",
    title: "Services",
    sub: "From first sketch to finished space — we provide end-to-end architectural and design services with a commitment to quality and detail.",
    cta: "Discuss Your Project",
    process: "Our Process",
    processTitle: "How we bring ideas to life",
    steps: [
      { n: "01", h: "Discovery", b: "We begin by listening — understanding your programme, lifestyle, and the spirit of what you want to create." },
      { n: "02", h: "Concept", b: "Initial sketches, spatial diagrams, and material references bring the idea into form before a single line of technical drawing." },
      { n: "03", h: "Develop", b: "The concept is refined into detailed design drawings, material specifications, and photorealistic 3D visualizations." },
      { n: "04", h: "Deliver", b: "On-site coordination, material procurement, and final quality control ensure the finished space matches the vision." },
    ],
    services: [
      {
        n: "01",
        title: "Architecture Design",
        description: "Full architectural design services for residential, commercial, and mixed-use projects — from initial concept through to construction documentation.",
        points: ["Site analysis & feasibility", "Concept design & development", "Planning submissions", "Technical drawings & specifications", "Construction supervision"],
      },
      {
        n: "02",
        title: "Interior Design",
        description: "Thoughtfully considered interiors where material, proportion, and light come together to create spaces that are both beautiful and deeply liveable.",
        points: ["Space planning & layout", "Material & finish specifications", "Furniture selection & custom pieces", "Lighting design", "Art & accessories curation"],
      },
      {
        n: "03",
        title: "3D Visualization",
        description: "Photorealistic renderings and animations that allow you to experience your project long before construction begins.",
        points: ["Still renderings (interior & exterior)", "Walkthrough animations", "Virtual reality experiences", "Material & finish explorations", "Presentation boards"],
      },
      {
        n: "04",
        title: "Concept Development",
        description: "For clients at the early stages of a project — we develop architectural concepts, feasibility studies, and design briefs that provide a clear direction forward.",
        points: ["Design brief development", "Precedent research", "Site & context analysis", "Massing & volume studies", "Presentation to stakeholders"],
      },
    ],
  },
  sq: {
    kicker: "Çfarë Ofrojmë",
    title: "Shërbimet",
    sub: "Nga skica e parë deri tek hapësira e përfunduar — ofrojmë shërbime të plota arkitekturore dhe dizajni me angazhim ndaj cilësisë.",
    cta: "Diskuto Projektin Tënd",
    process: "Procesi Ynë",
    processTitle: "Si i çojmë idetë në jetë",
    steps: [
      { n: "01", h: "Zbulim", b: "Fillojmë duke dëgjuar — duke kuptuar programin, stilin e jetesës dhe frymën e asaj që dëshironi të krijoni." },
      { n: "02", h: "Koncept", b: "Skicat fillestare, diagramet hapësinore dhe referencat e materialeve i japin formë idesë." },
      { n: "03", h: "Zhvillim", b: "Koncepti rafinohet në vizatime të detajuara, specifikimet e materialeve dhe vizualizime 3D fotorealiste." },
      { n: "04", h: "Realizim", b: "Koordinimi në terren dhe kontrolli i cilësisë sigurojnë që hapësira e përfunduar të përputhet me vizionin." },
    ],
    services: [
      {
        n: "01",
        title: "Dizajn Arkitektonik",
        description: "Shërbime të plota arkitektonike për projekte rezidenciale, komerciale dhe të përziera — nga koncepti fillestar deri te dokumentacioni i ndërtimit.",
        points: ["Analiza e terrenit", "Dizajn konceptual", "Dokumentacion teknik", "Mbikëqyrje e ndërtimit", "Koordinim me autoritetet"],
      },
      {
        n: "02",
        title: "Dizajn i Brendshëm",
        description: "Ambiente të menduar me kujdes ku materiali, proporcionet dhe drita krijojnë hapësira të bukura dhe funksionale.",
        points: ["Planifikimi hapësinor", "Zgjedhja e materialeve", "Mobilie dhe elemente custom", "Dizajn ndriçimi", "Kuranim artesh"],
      },
      {
        n: "03",
        title: "Vizualizim 3D",
        description: "Renderime dhe animacione fotorealiste që ju lejojnë të përjetoni projektin tuaj para fillimit të ndërtimit.",
        points: ["Renderime statike", "Animacione kalimi", "Eksplorime materialesh", "Panele prezantimi", "Eksperienca virtuale"],
      },
      {
        n: "04",
        title: "Zhvillim Konceptual",
        description: "Për klientët në fazat e hershme — zhvillojmë koncepte arkitektonike, studime fizibiliteti dhe briefe dizajni.",
        points: ["Zhvillimi i brief-it", "Kërkim precedentësh", "Analiza kontekstuale", "Studime volumike", "Prezantim palëve"],
      },
    ],
  },
  de: {
    kicker: "Was Wir Bieten",
    title: "Leistungen",
    sub: "Vom ersten Entwurf bis zum fertigen Raum — wir bieten umfassende Architektur- und Designleistungen mit Leidenschaft für Qualität.",
    cta: "Projekt besprechen",
    process: "Unser Prozess",
    processTitle: "Wie wir Ideen zum Leben erwecken",
    steps: [
      { n: "01", h: "Entdeckung", b: "Wir beginnen mit Zuhören — um Ihr Programm, Ihren Lebensstil und die Essenz des Projekts zu verstehen." },
      { n: "02", h: "Konzept", b: "Erste Skizzen, Raumdiagramme und Materialreferenzen geben der Idee Form." },
      { n: "03", h: "Entwicklung", b: "Das Konzept wird zu detaillierten Zeichnungen, Materialspezifikationen und fotorealistischen 3D-Visualisierungen." },
      { n: "04", h: "Realisierung", b: "Bauleitung und Qualitätskontrolle stellen sicher, dass der fertige Raum der Vision entspricht." },
    ],
    services: [
      {
        n: "01",
        title: "Architekturdesign",
        description: "Vollständige Architekturdienstleistungen für Wohn-, Gewerbe- und Mischnutzungsprojekte — vom ersten Konzept bis zur Bauausführung.",
        points: ["Standortanalyse", "Konzept & Entwurf", "Baugenehmigung", "Technische Zeichnungen", "Bauleitung"],
      },
      {
        n: "02",
        title: "Innendesign",
        description: "Durchdachte Innenräume, in denen Material, Proportion und Licht Räume schaffen, die schön und wohnlich sind.",
        points: ["Raumplanung", "Material & Oberflächen", "Möbel & Custom-Stücke", "Lichtplanung", "Kunstkuration"],
      },
      {
        n: "03",
        title: "3D-Visualisierung",
        description: "Fotorealistische Renderings und Animationen, die Ihr Projekt erlebbar machen, noch bevor der Bau beginnt.",
        points: ["Statische Renderings", "Walkthrough-Animationen", "Materialexplorationen", "Präsentationsboards", "VR-Erlebnisse"],
      },
      {
        n: "04",
        title: "Konzeptentwicklung",
        description: "Für Kunden in frühen Projektphasen — wir entwickeln Architekturkonzepte, Machbarkeitsstudien und Designbriefs.",
        points: ["Brief-Entwicklung", "Präzedenzrecherche", "Kontext- & Standortanalyse", "Massenentwicklung", "Stakeholder-Präsentation"],
      },
    ],
  },
};

function ServicesPage() {
  const [lang, setLang] = useState<Lang>("sq");
  const t = T[lang];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav lang={lang} setLang={setLang} />

      <section className="pt-40 pb-24 px-6 lg:px-12 bg-background">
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
        </div>
      </section>

      <section className="px-6 lg:px-12 pb-32">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid md:grid-cols-2 gap-px bg-border">
            {t.services.map((svc, i) => (
              <motion.div
                key={svc.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-background hover:bg-card transition-colors duration-700 p-12 md:p-16"
              >
                <span className="font-display text-sm text-accent tracking-widest">{svc.n}</span>
                <h2 className="mt-4 font-display text-4xl md:text-5xl text-foreground">{svc.title}</h2>
                <p className="mt-6 text-base text-muted-foreground leading-relaxed">{svc.description}</p>
                <ul className="mt-8 space-y-3">
                  {svc.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 h-px w-10 bg-accent group-hover:w-24 transition-all duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 md:py-44 px-6 lg:px-12 bg-foreground text-ivory">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-20">
            <p className="text-[10px] uppercase tracking-[0.4em] text-ivory/50 mb-5">— {t.process}</p>
            <h2 className="font-display text-5xl md:text-7xl text-ivory tracking-tight max-w-2xl">{t.processTitle}</h2>
          </div>
          <div className="space-y-0">
            {t.steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: i * 0.08 }}
                className="group grid grid-cols-12 gap-6 items-baseline border-t border-ivory/10 py-10 md:py-14 hover:bg-ivory/5 transition-colors duration-500 px-2"
              >
                <span className="col-span-2 md:col-span-1 font-display text-2xl md:text-3xl text-ivory/40">{s.n}</span>
                <h3 className="col-span-10 md:col-span-4 font-display text-4xl md:text-5xl text-ivory tracking-tight group-hover:translate-x-2 transition-transform duration-500">
                  {s.h}
                </h3>
                <p className="col-span-12 md:col-span-6 md:col-start-7 text-base text-ivory/60 leading-relaxed">{s.b}</p>
              </motion.div>
            ))}
            <div className="border-t border-ivory/10" />
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-card text-center">
        <div className="mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-6">— R Studio</p>
            <h2 className="font-display text-5xl md:text-6xl text-foreground tracking-tight">
              Ready to start?
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Tell us about your project and we'll get back to you within 24 hours.
            </p>
            <div className="mt-10">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-foreground text-ivory px-10 py-5 text-[11px] uppercase tracking-[0.3em] hover:bg-taupe transition-colors duration-500"
              >
                {t.cta}
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer lang={lang} />
    </main>
  );
}
