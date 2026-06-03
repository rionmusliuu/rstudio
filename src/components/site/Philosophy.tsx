import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Lang } from "./Nav";

const LOGO_URL = "/logo.png";

const T: Record<Lang, { quote: string; author: string }> = {
  sq: {
    quote: "Arkitektura nuk është vetëm hapësirë — është mënyra se si drita, materiali dhe heshtja takohen për të krijuar ndjenjë.",
    author: "Riola Musliu — Filozofia e Studios",
  },
  en: {
    quote: "Architecture is not just space — it's how light, material and silence come together to create feeling.",
    author: "Riola Musliu — Studio Philosophy",
  },
  de: {
    quote: "Architektur ist nicht nur Raum — sie ist, wie Licht, Material und Stille zusammenkommen, um Gefühl zu schaffen.",
    author: "Riola Musliu — Studio-Philosophie",
  },
};

export function Philosophy({ lang }: { lang: Lang }) {
  const t = T[lang];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.9]);

  const words = t.quote.split(" ");

  return (
    <section ref={ref} className="relative py-40 md:py-56 px-6 lg:px-12 bg-foreground text-ivory overflow-hidden">
      <motion.img
        src={LOGO_URL}
        alt=""
        style={{ y, rotate, scale }}
        className="pointer-events-none absolute -right-32 top-1/2 -translate-y-1/2 h-[110%] w-auto invert opacity-[0.07]"
      />
      <div className="relative mx-auto max-w-[1500px]">
        <p className="text-[10px] uppercase tracking-[0.5em] text-ivory/50 mb-12">— Manifesto</p>
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.15] text-ivory max-w-5xl tracking-tight">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0.1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-30%" }}
              transition={{ duration: 0.8, delay: i * 0.03 }}
              className="inline-block mr-[0.25em]"
            >
              {w}
            </motion.span>
          ))}
        </h2>
        <p className="mt-16 text-[11px] uppercase tracking-[0.4em] text-ivory/60">{t.author}</p>
      </div>
    </section>
  );
}
