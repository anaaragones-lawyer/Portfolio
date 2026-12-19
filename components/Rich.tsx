"use client";

import type { ReactNode } from "react";
import { useSite } from "./LanguageProvider";

/* Datos pendientes. En content/site.ts lo que falta se escribe [[Completar: lo que falta]]; acá se dibuja como un
   recuadro punteado para que no pase por dato real. Al reemplazar el texto sin los corchetes dobles, vuelve a ser
   un texto normal. */
const PENDIENTE = /\[\[(.+?)\]\]/g;

export function esPendiente(texto: string): boolean {
  return new RegExp(PENDIENTE.source).test(texto);
}

/** El texto sin las marcas [[ ]] (para atributos como aria-label, donde no se puede dibujar un recuadro) */
export function sinMarcas(texto: string): string {
  return texto.replace(PENDIENTE, "$1");
}

export default function Rich({ texto }: { texto: string }) {
  const { ui } = useSite();
  const partes: ReactNode[] = [];
  const re = new RegExp(PENDIENTE.source, "g");
  let ultimo = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(texto))) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index));
    partes.push(
      <mark key={m.index} className="pendiente" title={ui.pendiente}>
        {m[1]}
      </mark>,
    );
    ultimo = m.index + m[0].length;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return <>{partes}</>;
}
