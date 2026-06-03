import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";

const LOGO_URL = "/logo.png";

export type Lang = "sq" | "en" | "de";

const COPY: Record<Lang, { home: string; projects: string; services: string; about: string; contact: string }> = {
  sq: { home: "Ballina", projects: "Projektet", services: "Shërbimet", about: "Rreth Nesh", contact: "Kontakti" },
  en: { home: "Home", projects: "Projects", services: "Services", about: "About", contact: "Contact" },
  de: { home: "Start", projects: "Projekte", services: "Leistungen", about: "Über", contact: "Kontakt" },
};

export function Nav({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  const c = COPY[lang];
  const isHome = location.pathname === "/";
  const solidBg = scrolled || !isHome;

  const items: Array<[string, string]> = [
    ["/", c.home],
    ["/projects", c.projects],
    ["/services", c.services],
    ["/about", c.about],
    ["/contact", c.contact],
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        solidBg ? "py-3 bg-background/90 backdrop-blur-xl border-b border-border/40" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={LOGO_URL}
            alt="R Studio"
            className={`transition-all duration-500 ${solidBg ? "h-9" : "h-12"} w-auto object-contain mix-blend-multiply group-hover:rotate-[6deg]`}
          />
          <span className={`font-display tracking-[0.35em] transition-all duration-500 ${solidBg ? "text-base text-foreground" : "text-xl text-ivory"}`}>
            R STUDIO
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {items.map(([href, label]) => {
            const active = href === "/" ? location.pathname === "/" : location.pathname.startsWith(href);
            return (
              <Link
                key={href}
                to={href}
                className={`text-[11px] uppercase tracking-[0.28em] transition-colors duration-300 pb-0.5 ${
                  active
                    ? solidBg ? "text-foreground border-b border-foreground" : "text-ivory border-b border-ivory/60"
                    : solidBg ? "text-muted-foreground hover:text-foreground" : "text-ivory/70 hover:text-ivory"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1 text-[10px] uppercase tracking-[0.2em]">
            {(["sq", "en", "de"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  lang === l
                    ? solidBg ? "text-ivory bg-foreground" : "text-foreground bg-ivory"
                    : solidBg ? "text-muted-foreground hover:text-foreground" : "text-ivory/70 hover:text-ivory"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className={`lg:hidden transition-colors ${solidBg ? "text-foreground" : "text-ivory"}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-px w-7 bg-current transition-all duration-300 ${open ? "rotate-45 translate-y-2.5" : ""}`} />
              <span className={`block h-px w-7 bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`block h-px w-7 bg-current transition-all duration-300 ${open ? "-rotate-45 -translate-y-2.5" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden mt-4 mx-6 glass rounded-2xl p-6 space-y-5">
          {items.map(([href, label]) => {
            const active = href === "/" ? location.pathname === "/" : location.pathname.startsWith(href);
            return (
              <Link
                key={href}
                to={href}
                onClick={() => setOpen(false)}
                className={`block text-sm uppercase tracking-[0.22em] transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {label}
              </Link>
            );
          })}
          <div className="flex items-center gap-2 pt-4 border-t border-border">
            {(["sq", "en", "de"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setOpen(false); }}
                className={`px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest transition-colors ${
                  lang === l ? "text-ivory bg-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export { COPY };
