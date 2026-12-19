"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Seal from "./Seal";
import { romano } from "@/lib/util";
import { useLanguage } from "./LanguageProvider";

type Item = { id: string; label: string };

/* Encabezado fijo con filete doble. Enlaces cortos y precisos, el de la sección visible lleva un subrayado que se
   desliza (layoutId, como la píldora del menú del portfolio de Bellido). Debajo de 1024 px pasa a un menú que se
   despliega: botón con aria-expanded, se cierra con Escape, con un clic afuera o al elegir una sección. */
export default function Header({ nombre, nav }: { nombre: string; nav: Item[] }) {
  const { locale, setLocale, site } = useLanguage();
  const { ui } = site;
  const [activa, setActiva] = useState("inicio");
  const [abierto, setAbierto] = useState(false);
  const botonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Scroll spy: la sección activa es la que cruza una franja angosta a un tercio de la pantalla. Un solo observador,
     sin medir posiciones en cada cuadro del scroll. */
  useEffect(() => {
    const ids = ["inicio", ...nav.map((n) => n.id)];
    const secciones = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiva(e.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 },
    );
    secciones.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [nav]);

  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        botonRef.current?.focus();
      }
    };
    const alTocar = (e: PointerEvent) => {
      const t = e.target as Node;
      if (panelRef.current?.contains(t) || botonRef.current?.contains(t)) return;
      setAbierto(false);
    };
    const alRedimensionar = () => {
      if (window.innerWidth >= 1280) setAbierto(false);
    };
    document.addEventListener("keydown", alTeclear);
    document.addEventListener("pointerdown", alTocar);
    window.addEventListener("resize", alRedimensionar);
    return () => {
      document.removeEventListener("keydown", alTeclear);
      document.removeEventListener("pointerdown", alTocar);
      window.removeEventListener("resize", alRedimensionar);
    };
  }, [abierto]);

  return (
    <header
      data-site-header=""
      className="fixed inset-x-0 top-0 z-50 border-b-4 border-double border-navy/30 bg-ivory/95 backdrop-blur-sm"
      style={{ height: "var(--header-h)" }}
    >
      <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6 md:px-12">
        <a
          href="#inicio"
          className="flex min-w-0 items-center gap-3 text-navy xl:shrink-0"
          aria-label={`${nombre}: ${ui.irInicio}`}
          onClick={() => setAbierto(false)}
        >
          <Seal variant="mini" statico className="h-9 w-9 shrink-0" />
          <span className="display truncate text-lg leading-none min-[420px]:text-xl sm:text-2xl">{nombre}</span>
        </a>

        <nav aria-label={ui.navPrincipal} className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {nav.map((n) => {
              const actual = activa === n.id;
              return (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    aria-current={actual ? "location" : undefined}
                    className={`relative block py-2 text-xs uppercase tracking-[0.15em] transition-colors duration-[220ms] ${
                      actual ? "text-burgundy" : "text-ink-soft can-hover:hover:text-navy"
                    }`}
                  >
                    {n.label}
                    {actual && (
                      <m.span
                        layoutId="menu-activo"
                        className="absolute inset-x-0 -bottom-0.5 block h-px bg-burgundy"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={() => setLocale(locale === "es" ? "en" : "es")}
            aria-label={ui.cambiarIdioma}
            aria-pressed={locale === "en"}
            className="inline-flex h-10 items-center gap-1 rounded-full border border-navy/35 px-2.5 sm:gap-1.5 sm:px-3 text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted transition-colors duration-[220ms] can-hover:hover:bg-navy can-hover:hover:text-ivory active:bg-navy active:text-ivory"
          >
            <span aria-hidden="true" className={locale === "es" ? "text-burgundy" : ""}>
              ES
            </span>
            <span aria-hidden="true">/</span>
            <span aria-hidden="true" className={locale === "en" ? "text-burgundy" : ""}>
              EN
            </span>
          </button>

        <button
          ref={botonRef}
          type="button"
          className="-mr-2 grid h-12 w-12 place-items-center text-navy xl:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? ui.cerrarMenu : ui.abrirMenu}
          onClick={() => setAbierto((v) => !v)}
        >
          {abierto ? <X size={24} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={24} strokeWidth={1.5} aria-hidden="true" />}
        </button>
        </div>
      </div>

      <AnimatePresence>
        {abierto && (
          <m.div
            ref={panelRef}
            id="menu-movil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full border-b-4 border-double border-navy/30 bg-ivory xl:hidden"
          >
            <nav aria-label={ui.navSecciones} className="mx-auto max-w-[1120px] px-4 py-4 sm:px-6 md:px-12">
              <ol>
                {nav.map((n, i) => (
                  <li key={n.id} className="border-b border-navy/15 last:border-b-0">
                    <a
                      href={`#${n.id}`}
                      aria-current={activa === n.id ? "location" : undefined}
                      onClick={() => setAbierto(false)}
                      className={`flex min-h-12 items-baseline gap-4 py-3 ${activa === n.id ? "text-burgundy" : "text-navy"}`}
                    >
                      <span className="display w-8 text-xl text-burgundy/80">{romano(i + 1)}.</span>
                      <span className="display text-2xl">{n.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
