"use client";

import type { CSSProperties } from "react";
import { useSite } from "./LanguageProvider";
import TypeOn, { TypeBlock } from "./TypeOn";
import Section from "./Section";
import { reveal, romano } from "@/lib/util";

/* Título III. Se presenta como el índice de un libro: numeral, nombre, puntos guía y la cita del código. Debajo del nombre
   va la descripción. La orientación principal lleva su rótulo y un cuerpo mayor. En el celular los puntos guía se
   ocultan y la cita baja a su propia línea. Al entrar, el filete superior se traza, el numeral se estampa y los puntos
   guía se extienden hacia la cita; con el mouse, la fila se tiñe de borgoña. */
export default function Areas({ numeral, tono }: { numeral: string; tono: "ivory" | "parchment" }) {
  const { areas: a, ui } = useSite();
  return (
    <Section id="areas" numeral={numeral} titulo={a.titulo} intro={a.intro} tono={tono}>
      <hr {...reveal()} className="rule-double g-draw-x" />
      <ol>
        {a.items.map((it, i) => (
          <li
            key={it.nombre}
            {...reveal(i)}
            className="hov grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 border-b border-navy/20 py-8 md:grid-cols-[64px_minmax(0,1fr)] md:gap-x-6"
          >
            <span className="display hov-num g-stamp text-3xl text-burgundy md:text-5xl" aria-hidden="true">
              {romano(i + 1)}.
            </span>
            <TypeBlock>
              {it.principal && <p className="eyebrow mb-2">{ui.principal}</p>}
              <div className="flex flex-col md:flex-row md:items-end md:gap-4">
                <h3 className={`display ${it.principal ? "text-3xl md:text-5xl" : "text-3xl"}`}>
                  <span className="uline">{it.nombre}</span>
                </h3>
                <span
                  aria-hidden="true"
                  className="hov-dots g-draw-x mb-2 hidden flex-1 border-b-2 border-dotted border-navy/35 md:block"
                  style={{ "--d": 3 } as CSSProperties}
                />
                <span className="hov-ref mt-1 text-xs uppercase tracking-[0.18em] text-ink-muted md:mb-1 md:mt-0">{it.referencia}</span>
              </div>
              <p className="mt-4 max-w-[62ch] text-ink">
                <TypeOn text={it.descripcion} />
              </p>
            </TypeBlock>
          </li>
        ))}
      </ol>
    </Section>
  );
}
