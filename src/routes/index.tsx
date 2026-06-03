import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Nav, type Lang } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Stats } from "@/components/site/Stats";
import { FeaturedProjects } from "@/components/site/FeaturedProjects";
import { Philosophy } from "@/components/site/Philosophy";
import { Process } from "@/components/site/Process";
import { HomeServices } from "@/components/site/HomeServices";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "R Studio — Architecture & Interior Design by Riola Musliu" },
      { name: "description", content: "R Studio is an architecture and interior design practice in Gjilan, Kosovo, led by Riola Musliu — minimal, warm, enduring spaces." },
      { property: "og:title", content: "R Studio — Architecture & Interior Design" },
      { property: "og:description", content: "Minimal, warm and enduring spaces. Architecture, interior design and 3D visualization by Riola Musliu." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  const [lang, setLang] = useState<Lang>("sq");
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Marquee />
      <Stats lang={lang} />
      <FeaturedProjects lang={lang} />
      <Philosophy lang={lang} />
      <Process lang={lang} />
      <HomeServices lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
