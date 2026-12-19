"use client";

import Image from "next/image";
import { useSite } from "./LanguageProvider";
import TypeOn, { TypeBlock } from "./TypeOn";
import Section from "./Section";
import Rich from "./Rich";
import { reveal } from "@/lib/util";

/* Título II. Cada estudio es una placa con el período a la izquierda y el título a la derecha, junto al escudo de la
   institución (decorativo: el nombre ya está escrito, por eso alt vacío). Debajo, los bloques de materias,
   certificaciones, idiomas y distinciones. Los escudos se estampan al entrar (g-stamp). */
export default function Formacion({ numeral, tono }: { numeral: string; tono: "ivory" | "parchment" }) {
  const { formacion: f, ui } = useSite();
  return (
    <Section id="formacion" numeral={numeral} titulo={f.titulo} intro={f.intro} tono={tono}>
      <div className="space-y-6">
        {f.estudios.map((e, i) => (
          <div key={e.titulo} {...reveal(i)}>
          <TypeBlock>
          <article className="plate plate-hover p-6 md:p-12">
            <div className="grid gap-6 md:grid-cols-[208px_minmax(0,1fr)] md:gap-12">
              <div>
                <p className="eyebrow">{ui.periodo}</p>
                <p className="mt-2 text-ink">
                  <Rich texto={e.periodo} />
                </p>
                <p className="mt-4 inline-block border border-burgundy/50 px-3 py-1 text-xs uppercase tracking-[0.18em] text-burgundy">
                  {e.estado}
                </p>
                {e.promedio && (
                  <>
                    <p className="eyebrow mt-6">{ui.promedio}</p>
                    <p className="display mt-1 text-3xl lining-nums">{e.promedio}</p>
                  </>
                )}
              </div>
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <h3 className="display text-3xl">{e.titulo}</h3>
                  <p className="mt-2 font-display text-2xl font-medium italic text-ink-soft">
                    <Rich texto={e.institucion} />
                  </p>
                  <p className="mt-4 max-w-[56ch] text-ink">
                    <TypeOn text={e.detalle} />
                  </p>
                </div>
                {e.logo && (
                  <Image
                    src={e.logo}
                    alt=""
                    width={96}
                    height={96}
                    className="g-stamp h-16 w-16 shrink-0 object-contain md:h-24 md:w-24"
                  />
                )}
              </div>
            </div>
          </article>
          </TypeBlock>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2">
        {f.bloques.map((b, i) => (
          <div key={b.titulo} {...reveal(i % 2)}>
            <h3 className="eyebrow border-b border-navy/25 pb-3">{b.titulo}</h3>
            <ul className="diamond-list mt-4 space-y-2 text-ink">
              {b.items.map((it) => (
                <li key={it}>
                  <span className="uline">
                    <Rich texto={it} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
