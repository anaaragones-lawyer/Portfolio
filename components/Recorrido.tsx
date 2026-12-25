"use client";

import { useSite } from "./LanguageProvider";
import Fleuron from "./Ornament";
import Tinta from "./Tinta";
import { reveal } from "@/lib/util";

/* Recorrido: cuatro estaciones como tarjetas, de la práctica en la justicia federal a la orientación en Derecho Civil.
   Es un interludio entre la Presentación y la Formación, sin número de título: no está en el menú. El scroll es el del
   navegador (nada se fija ni se mueve con la rueda). Al llegar a cada tarjeta, su título y su texto se entintan una sola
   vez (Tinta.tsx). El texto de cada estación sale de content/site.ts y content/site.en.ts. */
export default function Recorrido() {
  const { recorrido: r } = useSite();

  return (
    <section id="recorrido" aria-labelledby="recorrido-titulo" className="bg-ivory">
      <div className="mx-auto max-w-[1120px] px-6 py-16 md:px-12 md:py-24">
        <header {...reveal()} className="mb-12 md:mb-16">
          <h2 id="recorrido-titulo" className="display text-3xl md:text-5xl">
            {r.titulo}
          </h2>
          <Fleuron className="mt-6 h-4 w-40 text-burgundy" />
          <p className="mt-6 max-w-[56ch] font-display text-xl font-medium italic text-ink-soft">{r.intro}</p>
        </header>

        <ol className="grid gap-6 md:grid-cols-2 md:gap-8">
          {r.estaciones.map((e, i) => (
            <li key={e.id} {...reveal(i % 2, "tarjeta")}>
              <article className="plate plate-hover flex h-full flex-col p-6 md:p-8">
                <p className="eyebrow">{e.eyebrow}</p>
                <h3 className="display mt-3 text-3xl">
                  <Tinta texto={e.titulo} />
                </h3>
                <p className="mt-4 max-w-[46ch] text-ink">
                  <Tinta texto={e.cuerpo} orden={1} />
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {e.etiquetas.map((t, k) => (
                    <li key={k} className="chip border border-navy/30 px-3 py-1 text-xs uppercase tracking-[0.12em] text-ink-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
