"use client";

import type { ReactNode } from "react";
import { useSite } from "./LanguageProvider";
import Fleuron from "./Ornament";
import { reveal } from "@/lib/util";

/* Envoltorio de cada sección (mismo papel que components/Section.tsx del portfolio de Bellido): rótulo, título,
   ornamento y bajada. Las secciones se numeran como los títulos de un código: «Título I», «Título II»… Los fondos
   alternan marfil y pergamino para marcar el ritmo sin cajas ni líneas pesadas. */
export default function Section({
  id,
  numeral,
  titulo,
  intro,
  tono = "ivory",
  children,
}: {
  id: string;
  numeral: string;
  titulo: string;
  intro?: string;
  tono?: "ivory" | "parchment";
  children: ReactNode;
}) {
  const { ui } = useSite();
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={tono === "parchment" ? "bg-parchment" : "bg-ivory"}>
      <div className="mx-auto max-w-[1120px] px-6 py-16 md:px-12 md:py-24">
        <header {...reveal()} className="mb-12 md:mb-16">
          <p className="eyebrow">
            {ui.titulo} {numeral}
          </p>
          <h2 id={`${id}-titulo`} className="display mt-3 text-3xl md:text-5xl">
            {titulo}
          </h2>
          <Fleuron className="mt-6 h-4 w-40 text-burgundy" />
          {intro && <p className="mt-6 max-w-[56ch] font-display text-xl font-medium italic text-ink-soft">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
