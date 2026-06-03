import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Nav, type Lang } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
const LOGO_URL = "/logo.png";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — R Studio Architecture & Interior Design" },
      { name: "description", content: "Get in touch with R Studio. Based in Gjilan, Kosovo. Architecture, interior design, and 3D visualization by Riola Musliu." },
    ],
  }),
  component: ContactPage,
});

const T: Record<Lang, {
  kicker: string;
  title: string;
  sub: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  subjectOptions: string[];
  msg: string;
  send: string;
  sent: string;
  sentSub: string;
  location: string;
  availability: string;
  availabilityText: string;
}> = {
  en: {
    kicker: "Get in Touch",
    title: "Let's build something",
    sub: "Tell us about your project — we reply within 24 hours.",
    name: "Full Name",
    email: "Email Address",
    phone: "Phone (optional)",
    subject: "Project Type",
    subjectOptions: ["Architecture Design", "Interior Design", "3D Visualization", "Concept Development", "Other"],
    msg: "Your Message",
    send: "Send Message",
    sent: "Message sent",
    sentSub: "Thank you — we'll be in touch within 24 hours.",
    location: "Location",
    availability: "Availability",
    availabilityText: "Open to projects across Kosovo and internationally.",
  },
  sq: {
    kicker: "Na Kontakto",
    title: "Le të krijojmë diçka",
    sub: "Tregona për projektin tënd — përgjigjemi brenda 24 orëve.",
    name: "Emri i Plotë",
    email: "Adresa Email",
    phone: "Telefon (opsional)",
    subject: "Lloji i Projektit",
    subjectOptions: ["Dizajn Arkitektonik", "Dizajn i Brendshëm", "Vizualizim 3D", "Zhvillim Konceptual", "Tjetër"],
    msg: "Mesazhi Juaj",
    send: "Dërgo Mesazhin",
    sent: "Mesazhi u dërgua",
    sentSub: "Faleminderit — do të kontaktojmë brenda 24 orëve.",
    location: "Lokacioni",
    availability: "Disponueshmëria",
    availabilityText: "I hapur për projekte në të gjithë Kosovën dhe ndërkombëtarisht.",
  },
  de: {
    kicker: "Kontakt",
    title: "Lass uns etwas bauen",
    sub: "Erzähl uns von deinem Projekt — Antwort innerhalb von 24 Stunden.",
    name: "Vollständiger Name",
    email: "E-Mail-Adresse",
    phone: "Telefon (optional)",
    subject: "Projekttyp",
    subjectOptions: ["Architekturdesign", "Innendesign", "3D-Visualisierung", "Konzeptentwicklung", "Sonstiges"],
    msg: "Ihre Nachricht",
    send: "Nachricht senden",
    sent: "Nachricht gesendet",
    sentSub: "Vielen Dank — wir melden uns innerhalb von 24 Stunden.",
    location: "Standort",
    availability: "Verfügbarkeit",
    availabilityText: "Offen für Projekte im Kosovo und international.",
  },
};

function ContactPage() {
  const [lang, setLang] = useState<Lang>("sq");
  const [done, setDone] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("");
  const t = T[lang];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav lang={lang} setLang={setLang} />

      <section className="pt-40 pb-32 px-6 lg:px-12">
        <div className="mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-16"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">— {t.kicker}</p>
            <h1 className="font-display text-6xl md:text-8xl lg:text-[10rem] text-foreground tracking-tight leading-[0.85]">
              {t.title}
            </h1>
            <p className="mt-6 text-base text-muted-foreground max-w-md leading-relaxed">{t.sub}</p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="lg:col-span-4 space-y-0"
            >
              {[
                [t.location, "Gjilan, Kosovo"],
                ["Email", "riolamusliu1@gmail.com"],
                ["Tel", "+383 48 853 625"],
                [t.availability, t.availabilityText],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-border py-8">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{k}</p>
                  <p className="mt-3 font-display text-xl md:text-2xl text-foreground leading-snug">{v}</p>
                </div>
              ))}
              <div className="pt-8 border-t border-border">
                <img src={LOGO_URL} alt="R Studio" className="h-14 w-auto mix-blend-multiply opacity-70" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="lg:col-span-8"
            >
              {done ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center justify-center h-full min-h-[400px] text-center py-16"
                >
                  <div className="h-16 w-16 rounded-full bg-card border border-border flex items-center justify-center mb-8">
                    <span className="font-display text-2xl text-foreground">✓</span>
                  </div>
                  <h2 className="font-display text-4xl text-foreground">{t.sent}</h2>
                  <p className="mt-4 text-muted-foreground max-w-sm">{t.sentSub}</p>
                </motion.div>
              ) : (
                <form
                  onSubmit={(e) => { e.preventDefault(); setDone(true); }}
                  className="space-y-10"
                >
                  <div className="grid md:grid-cols-2 gap-10">
                    {[
                      { id: "name", label: t.name, type: "text", required: true },
                      { id: "email", label: t.email, type: "email", required: true },
                    ].map((f) => (
                      <div key={f.id}>
                        <label htmlFor={f.id} className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                          {f.label}{f.required && " *"}
                        </label>
                        <input
                          id={f.id}
                          required={f.required}
                          type={f.type}
                          className="mt-3 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-lg text-foreground transition-colors placeholder:text-muted-foreground/40"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="grid md:grid-cols-2 gap-10">
                    <div>
                      <label htmlFor="phone" className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                        {t.phone}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        className="mt-3 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-lg text-foreground transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                        {t.subject}
                      </label>
                      <select
                        id="subject"
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        className="mt-3 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-lg text-foreground transition-colors cursor-pointer appearance-none"
                      >
                        <option value="" disabled>—</option>
                        {t.subjectOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-background">{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      {t.msg} *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      className="mt-3 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-lg text-foreground resize-none transition-colors"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="group inline-flex items-center gap-3 rounded-full bg-foreground text-ivory px-10 py-5 text-[11px] uppercase tracking-[0.3em] hover:bg-taupe transition-colors duration-500"
                  >
                    {t.send}
                    <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </main>
  );
}
