import type { CSSProperties } from "react";
import Rich from "./Rich";

/* Texto de una tarjeta que se oscurece al llegar con el scroll: está desde el primer render, claro, y cuando asoma un
   fade lo lleva a su color (.tinta en globals.css). Arranca cuando RevealObserver le pone la clase "is-in", una sola vez.
   El texto es un texto común, así que se lee, se busca y se copia aunque la animación no corra.
   `orden` encadena dos textos de una misma tarjeta: el cuerpo empieza un poco después que el título. */
export default function Tinta({ texto, orden = 0 }: { texto: string; orden?: number }) {
  return (
    <span className="tinta" style={orden > 0 ? ({ "--orden": orden } as CSSProperties) : undefined}>
      <span>
        <Rich texto={texto} />
      </span>
    </span>
  );
}
