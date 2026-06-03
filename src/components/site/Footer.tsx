import { Link } from "@tanstack/react-router";
import type { Lang } from "./Nav";

const LOGO_URL = "/logo.png";

const NAV: Record<Lang, { projects: string; services: string; about: string; contact: string; start: string }> = {
  en: { projects: "Projects", services: "Services", about: "About", contact: "Contact", start: "Start a project" },
  sq: { projects: "Projektet", services: "Shërbimet", about: "Rreth Nesh", contact: "Kontakti", start: "Fillo një projekt" },
  de: { projects: "Projekte", services: "Leistungen", about: "Über uns", contact: "Kontakt", start: "Projekt starten" },
};

export function Footer({ lang = "en" }: { lang?: Lang }) {
  const n = NAV[lang];
  return (
    <footer className="bg-foreground text-ivory">
      <div className="border-b border-ivory/10 py-24 md:py-32 px-6 lg:px-12">
        <div className="mx-auto max-w-[1500px] grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="md:col-span-2">
            <img src={LOGO_URL} alt="R Studio" className="h-16 w-auto invert opacity-90" />
            <p className="mt-8 font-display text-3xl md:text-5xl text-ivory leading-[1.1] tracking-tight max-w-xl">
              Let light shape the spaces you live in.
            </p>
            <Link
              to="/contact"
              className="group mt-10 inline-flex items-center gap-3 rounded-full border border-ivory/40 px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-ivory hover:bg-ivory hover:text-foreground transition-all duration-500"
            >
              {n.start}
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </Link>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-ivory/40 mb-6">Navigation</p>
            <ul className="space-y-4">
              {[
                ["/", lang === "en" ? "Home" : lang === "sq" ? "Ballina" : "Start"],
                ["/projects", n.projects],
                ["/services", n.services],
                ["/about", n.about],
                ["/contact", n.contact],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="text-[11px] uppercase tracking-[0.25em] text-ivory/60 hover:text-ivory transition-colors duration-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-ivory/40 mb-6">Contact</p>
            <ul className="space-y-4 text-[11px] uppercase tracking-[0.2em] text-ivory/60">
              <li>Gjilan, Kosovo</li>
              <li>
                <a href="mailto:riolamusliu1@gmail.com" className="hover:text-ivory transition-colors duration-300">
                  riolamusliu1@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+38348853625" className="hover:text-ivory transition-colors duration-300">
                  +383 48 853 625
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="py-8 px-6 lg:px-12">
        <div className="mx-auto max-w-[1500px] flex flex-col md:flex-row items-center justify-between gap-3 text-[10px] uppercase tracking-[0.3em] text-ivory/40">
          <span>© {new Date().getFullYear()} R Studio · Riola Musliu</span>
          <span>Powered by <a href="https://riondigital.com" target="_blank" rel="noopener noreferrer" className="hover:text-ivory/70 transition-colors duration-300">Rion Digital</a></span>
        </div>
      </div>
    </footer>
  );
}
