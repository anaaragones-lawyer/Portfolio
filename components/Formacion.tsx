"use client";

import Image from "next/image";
import { useSite } from "./LanguageProvider";
import Tinta from "./Tinta";
import Section from "./Section";
import Rich from "./Rich";
import CertificadoPreview from "./CertificadoPreview";
import { reveal } from "@/lib/util";

/* Título II. Cada estudio es una placa con el período a la izquierda y el título a la derecha, junto al escudo de la
   institución (decorativo: el nombre ya está escrito, por eso alt vacío). Debajo, las certificaciones
   (cada una con su botón «Ver certificado», que abre una vista previa) y los idiomas. Los escudos se estampan al entrar (g-stamp). */
export default function Formacion({ numeral, tono }: { numeral: string; tono: "ivory" | "parchment" }) {
  const { formacion: f, ui } = useSite();
  return (
    <Section id="formacion" numeral={numeral} titulo={f.titulo} intro={f.intro} tono={tono}>
      <div className="space-y-6">
        {f.estudios.map((e, i) => (
          <div key={i} {...reveal(i, "tarjeta")}>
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
                      <Tinta texto={e.detalle} />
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
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div {...reveal()}>
          <h3 className="eyebrow border-b border-navy/25 pb-3">{f.certificaciones.titulo}</h3>
          <ul className="divide-y divide-navy/15">
            {f.certificaciones.items.map((c, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-5">
                <div className="min-w-0 flex-1 basis-64">
                  <p className="font-display text-2xl font-medium leading-snug text-ink">{c.nombre}</p>
                  <p className="mt-1 text-ink-soft">{c.emisor}</p>
                  {c.detalle && <p className="mt-1 text-sm text-ink-muted">{c.detalle}</p>}
                </div>
                <CertificadoPreview cert={c} className="btn btn-ghost" />
              </li>
            ))}
          </ul>
        </div>

        <div {...reveal(1)}>
          <h3 className="eyebrow border-b border-navy/25 pb-3">{f.idiomas.titulo}</h3>
          <ul className="diamond-list mt-4 space-y-2 text-ink">
            {f.idiomas.items.map((it, k) => (
              <li key={k}>
                <span className="uline">{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
