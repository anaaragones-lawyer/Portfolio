"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Rich, { esPendiente } from "./Rich";

/* Efecto de tipeo para las tarjetas de información: el texto se "escribe" cuando la tarjeta entra en pantalla. Una sola
   vez por tarjeta (el observador se desconecta al disparar), con el scroll del navegador de siempre.

   Cada letra ya está en su lugar final (nada se mueve ni cambia de tamaño): solo pasa de transparente a opaca, una tras
   otra (transition-delay). Al cambiar de idioma con la tarjeta ya revelada, las letras nuevas nacen visibles: no se
   vuelve a escribir. Sin JavaScript, o con "reducir movimiento", el texto se ve entero (ver .tw-char en globals.css).
   Para lectores de pantalla, cada texto va entero en un <span class="sr-only"> y las letras sueltas quedan ocultas. */

/* Una vez terminada la escritura, el texto vuelve a ser un solo nodo de texto (cientos de <span> menos en la página) y
   los cambios de idioma posteriores lo reemplazan sin animación. Fuera de un TypeBlock también es texto plano. */
const Hecho = createContext(true);

/* Lo que dura la escritura más larga de una tarjeta (título + cuerpo) más la transición de la última letra */
const ESPERA_FINAL_MS = 2 * 1100 + 400;

const PASO_MAX_MS = 16;
const TOTAL_MAX_MS = 1100;
const paso = (largo: number) => Math.min(PASO_MAX_MS, TOTAL_MAX_MS / Math.max(largo, 1));

/** Cuánto tarda en escribirse un texto (para encadenar el siguiente con `delay`) */
export const duracionTipeo = (texto: string) => Math.round(Array.from(texto).length * paso(Array.from(texto).length));

export function TypeBlock({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [listo, setListo] = useState(false);
  const [hecho, setHecho] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setListo(true);
      setHecho(true);
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        setListo(true);
        io.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!listo) return;
    const t = setTimeout(() => setHecho(true), ESPERA_FINAL_MS);
    return () => clearTimeout(t);
  }, [listo]);

  return (
    <Hecho.Provider value={hecho}>
      <div ref={ref} data-typeblock="" className={`${listo ? "is-typed " : ""}${className ?? ""}`}>
        {children}
      </div>
    </Hecho.Provider>
  );
}

export default function TypeOn({ text, delay = 0 }: { text: string; delay?: number }) {
  const hecho = useContext(Hecho);
  if (esPendiente(text)) return <Rich texto={text} />;
  if (hecho) return <>{text}</>;
  const letras = Array.from(text);
  const p = paso(letras.length);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {letras.map((c, i) => (
          <span key={i} className="tw-char" style={{ transitionDelay: `${Math.round(delay + i * p)}ms` }}>
            {c}
          </span>
        ))}
      </span>
    </>
  );
}
