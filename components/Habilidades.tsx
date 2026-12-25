"use client";

import { useSite } from "./LanguageProvider";
import Tinta from "./Tinta";
import Section from "./Section";
import { reveal } from "@/lib/util";

/* Título V. Seis grupos numerados como los artículos de un código, cada uno con su filete doble, que se traza al
   entrar y se tiñe de borgoña con el mouse. Solo competencias de trabajo: nada de rasgos de personalidad.

   Alineación: cada grupo es una subgrilla de la lista (clase .hab, ver globals.css), así que el encabezado, el filete,
   la descripción y el punteo comparten la misma altura en todas las tarjetas de una fila, aunque una descripción
   ocupe dos renglones y otra uno. El espacio entre filas va como padding de cada grupo (no como gap de la lista),
   porque la subgrilla hereda el gap de la grilla madre. */
export default function Habilidades({ numeral, tono }: { numeral: string; tono: "ivory" | "parchment" }) {
  const { habilidades: h, ui } = useSite();
  return (
    <Section id="habilidades" numeral={numeral} titulo={h.titulo} intro={h.intro} tono={tono}>
      <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {h.items.map((it, i) => (
          <li key={i} {...reveal(i % 3, "tarjeta")} className="hov hab">
            <div>
              <article>
                <header>
                  <p className="eyebrow">
                    {ui.articulo} {i + 1}
                  </p>
                  <h3 className="display mt-2 text-2xl">{it.nombre}</h3>
                </header>
                <hr className="rule-double g-draw-x mt-4" />
                <p className="mt-4 italic text-ink-muted">
                  <Tinta texto={it.descripcion} />
                </p>
                <ul className="diamond-list mt-4 space-y-2 text-ink">
                  {it.items.map((s, k) => (
                    <li key={k}>
                      <span className="uline">{s}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
