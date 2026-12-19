import { site } from "@/content/site";
import { SITE_URL } from "@/lib/site";
import { romano } from "@/lib/util";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SealIntro from "@/components/SealIntro";
import MotionFull from "@/components/MotionFull";
import RevealObserver from "@/components/RevealObserver";
import SectionStepper from "@/components/SectionStepper";
import Presentacion from "@/components/Presentacion";
import Recorrido from "@/components/Recorrido";
import Formacion from "@/components/Formacion";
import Areas from "@/components/Areas";
import Experiencia from "@/components/Experiencia";
import Habilidades from "@/components/Habilidades";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

/* Orden: Portada → Título I Presentación → Recorrido (escena con scroll, sin número) → II Formación → III Áreas → IV Experiencia → V Habilidades → VI Contacto.
   El menú, la numeración romana y los fondos alternados salen del mismo orden. Sin entradas de experiencia, esa sección
   desaparece y el resto se renumera. */
export default function Home() {
  const nav = site.nav.filter((n) => n.id !== "experiencia" || site.experiencia.items.length > 0);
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
        Saltar al contenido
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
