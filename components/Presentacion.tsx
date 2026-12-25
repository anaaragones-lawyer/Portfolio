"use client";

import Image from "next/image";
import { useSite } from "./LanguageProvider";
import Section from "./Section";
import Seal from "./Seal";
import Rich from "./Rich";
import { reveal } from "@/lib/util";

/* Título I. Texto a la izquierda (con capitular en el primer párrafo) y, a la derecha, el retrato en una placa. Al llegar,
   la foto se revela de sepia al color como una placa fotográfica y el sello se estampa en la esquina (g-develop y
   g-stamp, ver globals.css). Sin foto configurada se dibuja el sello grande con un aviso de dato pendiente. */
export default function Presentacion({ numeral, tono }: { numeral: string; tono: "ivory" | "parchment" }) {
  const p = useSite().presentacion;
  return (
    <Section id="presentacion" numeral={numeral} titulo={p.titulo} intro={p.intro} tono={tono}>
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <div className="justificado max-w-[62ch] space-y-6">
          {p.parrafos.map((t, i) => (
            <p key={i} {...reveal(i, "texto")} className={i === 0 ? "dropcap text-ink" : "text-ink"}>
              <Rich texto={t} />
            </p>
          ))}
        </div>

        <figure {...reveal(1)} className="mx-auto w-full max-w-[320px] lg:mx-0">
          <div className="relative">
            <div className="plate p-4">
              <div className="relative aspect-[4/5] overflow-hidden bg-parchment text-navy">
                {p.foto ? (
                  <Image
                    src={p.foto}
                    alt={p.fotoAlt}
                    fill
                    sizes="(min-width: 1024px) 288px, 320px"
                    className="g-develop object-cover object-[50%_28%]"
                  />
                ) : (
                  <Seal id="sello-retrato" statico className="absolute inset-0 m-auto h-[88%] w-[88%]" />
                )}
              </div>
            </div>
            {p.foto && (
              <div
                aria-hidden="true"
                className="g-stamp absolute -bottom-5 -right-3 grid h-20 w-20 place-items-center rounded-full border border-ivory/40 bg-navy text-ivory shadow-[0_10px_20px_-12px_rgb(var(--c-navy)/0.7)] sm:-right-5"
                style={{ "--d": 4 } as React.CSSProperties}
              >
                <Seal variant="mini" statico className="h-14 w-14" />
              </div>
            )}
          </div>
          <figcaption className="mt-10 text-center">
            <span className="display block text-2xl">{p.pie}</span>
            <span className="eyebrow mt-2 block">{p.pieDetalle}</span>
            {!p.foto && (
              <span className="mt-4 block text-sm">
                <Rich texto="[[Completar: retrato profesional, ver README]]" />
              </span>
            )}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
