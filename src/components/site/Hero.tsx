import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Lang } from "./Nav";

const HERO_VIDEO_URL = "/hero.mp4";

const HERO: Record<Lang, { cta: string; scroll: string; loc: string; contact: string }> = {
  sq: { cta: "Eksploro Projektet", scroll: "Lëviz poshtë", loc: "Gjilan · Kosovë", contact: "Na Kontakto" },
  en: { cta: "Explore Projects", scroll: "Scroll", loc: "Gjilan · Kosovo", contact: "Get in Touch" },
  de: { cta: "Projekte ansehen", scroll: "Scrollen", loc: "Gjilan · Kosovo", contact: "Kontakt" },
};

export function Hero({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const t = HERO[lang];

  return (
    <section id="home" ref={ref} className="relative h-[110svh] w-full overflow-hidden bg-foreground">
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <video
          src={HERO_VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/70" />
      </motion.div>


      <motion.div style={{ y: textY, opacity }} className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-[11px] uppercase tracking-[0.6em] text-ivory/80 mb-8"
        >
          {t.loc}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[22vw] md:text-[18vw] lg:text-[16vw] leading-[0.85] text-ivory tracking-[-0.04em]"
        >
          R Studio
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="mt-6 text-[12px] uppercase tracking-[0.4em] text-ivory/70 max-w-sm"
        >
          Architecture & Interior Design by Riola Musliu
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="/projects"
            className="group inline-flex items-center gap-3 rounded-full bg-ivory text-foreground px-9 py-4 text-[11px] uppercase tracking-[0.35em] hover:bg-ivory/90 transition-all duration-500"
          >
            {t.cta}
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </a>
          <a
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-full border border-ivory/40 px-9 py-4 text-[11px] uppercase tracking-[0.35em] text-ivory hover:bg-ivory hover:text-foreground transition-all duration-500"
          >
            {t.contact}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-ivory/70">{t.scroll}</span>
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="block h-12 w-px bg-ivory/60"
        />
      </motion.div>
    </section>
  );
}
