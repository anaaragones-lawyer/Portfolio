"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { site as siteEs, type Site } from "@/content/site";
import { siteEn } from "@/content/site.en";

export type Locale = "es" | "en";

const STORAGE_KEY = "locale";
const TABLAS: Record<Locale, Site> = { es: siteEs, en: siteEn };

type Contexto = { locale: Locale; setLocale: (l: Locale) => void; site: Site };

/* Equivalente de un LanguageContext: el idioma elegido y el objeto de contenido correspondiente (content/site.ts o
   content/site.en.ts). El primer render es siempre en español, igual que el HTML del servidor, para que la hidratación
   coincida; si el visitante ya había elegido inglés, se aplica apenas monta. Se guarda en localStorage. */
const Language = createContext<Contexto>({ locale: "es", setLocale: () => {}, site: siteEs });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "en") setLocaleState("en");
    } catch {
      /* sin almacenamiento (modo privado): queda el español */
    }
  }, []);

  const site = TABLAS[locale];

  /* <html lang>, título y descripción de la pestaña acompañan al idioma. lang se escribe solo si cambia: volver a poner el
     mismo obliga al navegador a recalcular el estilo de toda la página al cargar. */
  useEffect(() => {
    const raiz = document.documentElement;
    if (raiz.lang !== site.lang) raiz.lang = site.lang;
    document.title = site.meta.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", site.meta.descripcion);
  }, [site]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* el idioma vale igual para esta visita */
    }
  }, []);

  const valor = useMemo(() => ({ locale, setLocale, site }), [locale, setLocale, site]);
  return <Language.Provider value={valor}>{children}</Language.Provider>;
}

export const useSite = (): Site => useContext(Language).site;
export const useLanguage = () => useContext(Language);
