import type { CSSProperties } from "react";

/** Número romano (1–39): los títulos del portfolio se numeran como los de un código */
export function romano(n: number): string {
  const tabla: [number, string][] = [
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let resto = n;
  let salida = "";
  for (const [valor, letra] of tabla) {
    while (resto >= valor) {
      salida += letra;
      resto -= valor;
    }
  }
  return salida;
}

/** Atributos de entrada al hacer scroll (ver RevealObserver). `orden` escalona los elementos de un mismo bloque.
    "tarjeta" es para las que llevan un texto que se entinta: se revelan antes de asomar, así no dejan un hueco. */
export function reveal(orden = 0, tipo: "" | "tarjeta" = "") {
  return { "data-reveal": tipo, style: { "--d": orden } as CSSProperties };
}
