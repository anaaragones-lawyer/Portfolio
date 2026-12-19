"use client";

import { useMemo } from "react";
import { SITE_URL } from "@/lib/site";
import { romano } from "@/lib/util";
import { useSite } from "./LanguageProvider";
import Header from "./Header";
import Hero from "./Hero";
import SealIntro from "./SealIntro";
import MotionFull from "./MotionFull";
import RevealObserver from "./RevealObserver";
import SectionStepper from "./SectionStepper";
import Presentacion from "./Presentacion";
import Recorrido from "./Recorrido";
import Formacion from "./Formacion";
import Areas from "./Areas";
import Experiencia from "./Experiencia";
import Habilidades from "./Habilidades";
import Contacto from "./Contacto";
import Footer from "./Footer";

/* Orden: Portada → Título I Presentación → Recorrido (tarjetas, sin número) → II Formación → III Áreas → IV Experiencia → V Habilidades → VI Contacto.
   El menú, la numeración romana y los fondos alternados salen del mismo orden. Sin entradas de experiencia, esa sección
   desaparece y el resto se renumera. El contenido sale del idioma elegido (LanguageProvider). */
export default function Home() {
  const site = useSite();
  const nav = useMemo(
    () => site.nav.filter((n) => n.id !== "experiencia" || site.experiencia.items.length > 0),
    [site],
  );
  const posicion = (id: string) => nav.findIndex((n) => n.id === id);
  const numeral = (id: string) => romano(posicion(id) + 1);
  /* Fondos alternados: las secciones de lugar par van en pergamino, las impares en marfil */
  const tono = (id: string) => (posicion(id) % 2 === 0 ? ("parchment" as const) : ("ivory" as const));

  /* Datos estructurados para buscadores: solo datos ya publicados en la página, nunca un dato pendiente */
  const personaJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.nombre,
    jobTitle: site.titulo,
    url: SITE_URL,
    sameAs: [site.contacto.linkedin],
    knowsLanguage: ["es", "en"],
    knowsAbout: site.areas.items.map((a) => a.nombre),
  };

  return (
    <MotionFull>
      <a href="#contenido" className="skip-link">
        {site.ui.saltar}
      </a>
      {site.intro && <SealIntro />}
      <Header nombre={site.nombre} nav={nav} />
      <main id="contenido" className="overflow-x-clip">
        <Hero />
        <Presentacion numeral={numeral("presentacion")} tono={tono("presentacion")} />
        <Recorrido />
        <Formacion numeral={numeral("formacion")} tono={tono("formacion")} />
        <Areas numeral={numeral("areas")} tono={tono("areas")} />
        {site.experiencia.items.length > 0 && <Experiencia numeral={numeral("experiencia")} tono={tono("experiencia")} />}
        <Habilidades numeral={numeral("habilidades")} tono={tono("habilidades")} />
        <Contacto numeral={numeral("contacto")} />
      </main>
      <Footer nav={nav} />
      <RevealObserver />
      <SectionStepper />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personaJsonLd).split("<").join("\\u003c") }} />
    </MotionFull>
  );
}
