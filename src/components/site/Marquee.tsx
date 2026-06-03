import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const LOGO_URL = "/logo.png";

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-40%"]);
  const words = ["Architecture", "Interior", "3D Visualization", "Consultancy", "Riola Musliu"];
  return (
    <section ref={ref} className="relative py-24 md:py-36 overflow-hidden bg-background border-y border-border/40">
      <motion.div style={{ x }} className="flex items-center gap-16 whitespace-nowrap">
        {[...Array(3)].flatMap((_, k) =>
          words.map((w, i) => (
            <div key={`${k}-${i}`} className="flex items-center gap-16">
              <span className="font-display text-[14vw] md:text-[10vw] text-foreground leading-none tracking-tight">
                {w}
              </span>
              <img src={LOGO_URL} alt="" className="h-[8vw] md:h-[6vw] w-auto mix-blend-multiply opacity-70" />
            </div>
          )),
        )}
      </motion.div>
    </section>
  );
}
