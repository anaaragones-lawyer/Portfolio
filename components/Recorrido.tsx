import { site } from "@/content/site";
import geometria from "@/content/recorrido.json";
import { withBasePath } from "@/lib/basePath";
import ScrollWorld, { type Escena, type Portal } from "./ScrollWorld";

/* Recorrido: una escena que avanza con el scroll (motor scroll-world, modo de capas). Es un interludio entre la
   Presentación y la Formación, sin número de título: no está en el menú. El texto de cada estación sale de
   content/site.ts; los dibujos, los puntos de cámara y el zoom, de content/recorrido.json (lo escribe
   scripts/escenas.mjs). El texto también se escribe en el servidor como lista: se ve sin JavaScript y los lectores de
   pantalla lo leen una sola vez (el motor oculta su copia con aria-hidden). */
const pct = (v: number[], p: number[]): [number, number] => [Math.round(((p[0] - v[0]) / v[2]) * 100), Math.round(((p[1] - v[1]) / v[3]) * 100)];

export default function Recorrido() {
  const r = site.recorrido;
  const escenas: Escena[] = r.estaciones.map((e, i) => {
    const g = geometria[i];
    // scrub-engine.js asigna estas rutas directo a img.src: a diferencia de next/image, no pasan por
    // ningún loader que anteponga basePath, así que hay que hacerlo acá.
    const imagenes = withBasePath(g.imagenes);
    const base = `${imagenes}-base.webp`;
    const baseM = `${imagenes}-base-m.webp`;
    return {
      id: e.id,
      label: e.etiqueta,
      eyebrow: e.eyebrow,
      title: e.titulo,
      body: e.cuerpo,
      tags: e.etiquetas,
      still: base,
      stillMobile: baseM,
      base,
      baseMobile: baseM,
      float: `${imagenes}-float.webp`,
      floatMobile: `${imagenes}-float-m.webp`,
      depth: g.depth,
      view: g.view as Escena["view"],
      viewMobile: g.viewMovil as Escena["viewMobile"],
      focusPt: g.focusPt as [number, number],
      focus: pct(g.view, g.focusPt),
      focusMobile: pct(g.viewMovil, g.focusPt),
      zoom: g.zoom,
      scroll: 1,
      linger: 0.15,
    };
  });
  // Cada portal es un punto de la escena que sale: por ahí entra la cámara y de ahí crece la siguiente
  const portales: Portal[] = geometria.slice(0, -1).map((g) => ({ kind: "dive", at: g.portal as [number, number] }));

  return (
    <section id="recorrido" aria-labelledby="recorrido-titulo" className="world">
      <div className="world__fallback mx-auto max-w-[1120px] px-6 py-16 md:px-12 md:py-24">
        <h2 id="recorrido-titulo" className="display text-3xl md:text-5xl">
          {r.titulo}
        </h2>
        <p className="mt-4 max-w-[56ch] font-display text-xl font-medium italic text-ink-soft">{r.intro}</p>
        <ol className="mt-12 space-y-8">
          {r.estaciones.map((e) => (
            <li key={e.id}>
              <p className="eyebrow">{e.eyebrow}</p>
              <h3 className="display mt-2 text-2xl">{e.titulo}</h3>
              <p className="mt-2 max-w-[62ch] text-ink">{e.cuerpo}</p>
            </li>
          ))}
        </ol>
      </div>
      <ScrollWorld escenas={escenas} portales={portales} />
    </section>
  );
}
