import { motion } from "framer-motion";
import { useState } from "react";
import type { Lang } from "./Nav";

const T: Record<Lang, { kicker: string; title: string; sub: string; name: string; email: string; msg: string; send: string; sent: string; loc: string }> = {
  sq: { kicker: "Na Kontakto", title: "Le të krijojmë diçka", sub: "Tregona për projektin tënd. Ne përgjigjemi brenda 24 orëve.", name: "Emri", email: "Email", msg: "Mesazhi", send: "Dërgo Mesazhin", sent: "Faleminderit — do të kontaktojmë së shpejti.", loc: "Lokacioni" },
  en: { kicker: "Get in Touch", title: "Let's build something", sub: "Tell us about your project. We reply within 24 hours.", name: "Name", email: "Email", msg: "Message", send: "Send Message", sent: "Thank you — we'll be in touch shortly.", loc: "Location" },
  de: { kicker: "Kontakt", title: "Lass uns etwas bauen", sub: "Erzähl uns von deinem Projekt. Antwort innerhalb von 24 Stunden.", name: "Name", email: "E-Mail", msg: "Nachricht", send: "Nachricht senden", sent: "Danke — wir melden uns in Kürze.", loc: "Standort" },
};

export function Contact({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [done, setDone] = useState(false);
  return (
    <section id="contact" className="relative py-32 md:py-44 px-6 lg:px-10 bg-secondary/40">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 lg:gap-24">
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">— {t.kicker}</p>
          <h2 className="font-display text-5xl md:text-7xl text-foreground text-balance">{t.title}</h2>
          <p className="mt-6 text-muted-foreground max-w-md leading-relaxed">{t.sub}</p>

          <div className="mt-14 space-y-8">
            {[
              [t.loc, "Gjilan, Kosovo"],
              ["Email", "riolamusliu1@gmail.com"],
              ["Tel", "+383 48 853 625"],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-border pt-5">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{k}</p>
                <p className="mt-2 font-display text-2xl text-foreground">{v}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          onSubmit={(e) => { e.preventDefault(); setDone(true); }}
          className="space-y-8"
        >
          {[
            { id: "name", label: t.name, type: "text" },
            { id: "email", label: t.email, type: "email" },
          ].map((f) => (
            <div key={f.id}>
              <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{f.label}</label>
              <input
                required
                type={f.type}
                className="mt-2 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-lg text-foreground transition-colors"
              />
            </div>
          ))}
          <div>
            <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{t.msg}</label>
            <textarea
              required
              rows={5}
              className="mt-2 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-lg text-foreground resize-none transition-colors"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3 }}
            type="submit"
            className="group inline-flex items-center gap-3 rounded-full bg-foreground text-ivory px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-taupe transition-colors duration-500"
          >
            {done ? "✓" : t.send}
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </motion.button>
          {done && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-muted-foreground">
              {t.sent}
            </motion.p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
