"use client";

import Image from "next/image";
import { useSite } from "./LanguageProvider";
import TypeOn, { TypeBlock } from "./TypeOn";
import Section from "./Section";
import Rich from "./Rich";
import { reveal } from "@/lib/util";

/* Título IV. Línea de tiempo vertical con un rombo por entrada; cada una es una placa. De la más reciente a la más
   antigua. El rótulo de ámbito (judicial o privado) repite el corte que hace Ana en su perfil. Cada tramo de la línea se
   traza hacia abajo y el rombo se estampa cuando su entrada llega a la pantalla (g-line-y y g-stamp). */
export default function Experiencia({ numeral, tono }: { numeral: string; tono: "ivory" | "parchment" }) {
  const { experiencia: x, ui } = useSite();
  return (
    <Section id="experiencia" numeral={numeral} titulo={x.titulo} intro={x.intro} tono={tono}>
      <ol className="ml-1.5 md:ml-3">
        {x.items.map((e) => (
          <li key={`${e.organizacion}-${e.periodo}`} {...reveal()} className="relative pb-12 pl-8 last:pb-0 md:pl-12">
            <span aria-hidden="true" className="g-line-y absolute bottom-0 left-0 top-0 w-px bg-navy/30" />
            <span aria-hidden="true" className="g-stamp absolute -left-[5px] top-2 h-[9px] w-[9px] rotate-45 bg-burgundy" />
            <TypeBlock>
            <article className="plate plate-hover p-6 md:p-8">
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <p className="eyebrow">{e.ambito}</p>
                    <p className="text-sm text-ink-muted">
                      <Rich texto={e.periodo} />
                      {e.duracion ? ` · ${e.duracion}` : ""}
                    </p>
                  </div>
                  <h3 className="display mt-3 text-3xl">
                    <Rich texto={e.puesto} />
                  </h3>
                  <p className="mt-1 font-display text-2xl font-medium italic text-ink-soft">
                    <Rich texto={e.organizacion} />
                    {e.lugar && <span className="text-ink-muted"> · {e.lugar}</span>}
                  </p>
                </div>
                {e.logo && (
                  <Image
                    src={e.logo}
                    alt=""
                    width={80}
                    height={80}
                    className="g-stamp h-14 w-14 shrink-0 object-contain md:h-20 md:w-20"
                  />
                )}
              </div>
              <p className="mt-4 max-w-[62ch] text-ink">
                <TypeOn text={e.descripcion} />
              </p>
              {e.funciones.length > 0 && (
                <ul className="diamond-list mt-4 max-w-[62ch] space-y-2 text-ink">
                  {e.funciones.map((f) => (
                    <li key={f}>
                      <span className="uline">
                        <Rich texto={f} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {e.etiquetas.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={ui.temas}>
                  {e.etiquetas.map((t) => (
                    <li key={t} className="chip border border-navy/30 px-3 py-1 text-xs uppercase tracking-[0.12em] text-ink-muted">
                      <span className="uline">
                        <Rich texto={t} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
            </TypeBlock>
          </li>
        ))}
      </ol>
    </Section>
  );
}
