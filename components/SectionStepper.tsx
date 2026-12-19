"use client";

import { useEffect, useRef } from "react";
import { estacionesDe } from "@/lib/estacionesPuente";

/* Navegación con las flechas (↓ → avanzan; ↑ ← retroceden) y con un clic de mouse en el fondo vacío; a propósito no
   se anuncia en la página (ni texto, ni ícono, ni pista: es para quien lo descubre). Adaptado de la receta de
   Matías (reutilizable/codigo/navegacion-oculta-secciones, portfoliobellido y su /fitness) en modo "sections": de
   sección completa en sección completa (main section[id], el footer).

   Excepción: el recorrido con scroll (.world) no se salta entero. Mientras la parada de partida cae dentro de él,
   avanza estación por estación (ver lib/estacionesPuente.ts, que llena ScrollWorld.tsx) para que una flecha nunca se
   lleve por delante una estación entera sin mostrarla; recién al pasar la última sigue a la sección de después (y,
   al retroceder desde la primera, a la de antes).

   No interfiere con un control enfocado (link, botón, campo, el menú), un texto seleccionado ni teclas modificadoras.
   En el celular un toque no hace nada (ahí se toca el fondo sin querer). Con "reducir movimiento", el salto es
   instantáneo. */

/* Lo que NO es fondo: controles, placas, listas, figuras y el recorrido con scroll (tiene su propio clic en los
   puntos de la ruta) */
const NOT_BACKGROUND =
  "a,button,input,textarea,select,label,summary,form,[role=button],[role=link],[role=tab],[role=slider],[role=dialog],[contenteditable=true],article,.plate,.world,figure,li,ul,ol,dl,table,img,svg,video,canvas,iframe";
/* Si el foco está en algo de esto, las flechas mantienen su función normal */
const KEEPS_ARROWS = `${NOT_BACKGROUND},[tabindex]`;
/* Cada parada queda a esta distancia del borde de arriba (el mismo scroll-margin-top de section[id]: debajo del
   encabezado fijo) */
const STOP_OFFSET = 72;

const hasOwnText = (el: Element) => Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? "").trim() !== "");

/* Posiciones de scroll (scrollY) de una lista de elementos, ordenadas y sin repetidas */
function stopsOf(selector: string, maxScroll: number) {
  const ys = Array.from(document.querySelectorAll<HTMLElement>(selector))
    .filter((el) => el.offsetParent !== null || el.getClientRects().length > 0) // visibles
    .map((el) => Math.round(Math.min(maxScroll, Math.max(0, el.getBoundingClientRect().top + window.scrollY - STOP_OFFSET))))
    .sort((a, b) => a - b);
  return ys.filter((y, i) => i === 0 || y - ys[i - 1] > 8);
}

export default function SectionStepper() {
  const estadoRef = useRef<{ lockUntil: number; lastPointer: string; heading: { y: number; until: number } | null }>({
    lockUntil: 0,
    lastPointer: "mouse",
    heading: null,
  });

  useEffect(() => {
    const estado = estadoRef.current;

    /** Mueve a la parada siguiente (1) o anterior (-1). Devuelve si hubo destino. */
    const go = (dir: 1 | -1) => {
      const now = performance.now();
      if (now < estado.lockUntil) return true; // tecla mantenida apretada: una parada por vez
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const h = estado.heading;
      const from = h && now < h.until && Math.abs(window.scrollY - h.y) > 4 ? h.y : window.scrollY;
      const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      const reach = window.innerHeight - Math.max(0, headerBottom) - 8;
      const slack = Math.min(80, window.innerHeight * 0.1);

      // ¿La parada de partida cae dentro de un recorrido con scroll que ya está montado? De ser así, un paso mueve
      // una estación (no la sección entera), salvo que ya sea la última (al avanzar) o la primera (al retroceder):
      // ahí se sigue de largo con el salto de sección normal, de abajo.
      for (const mundo of document.querySelectorAll<HTMLElement>("main .world")) {
        const api = estacionesDe(mundo);
        if (!api) continue;
        const r = mundo.getBoundingClientRect();
        // -STOP_OFFSET: "estar parado en la sección" (adonde te deja una flecha) es 72 px antes de su borde real, no
        // el borde en sí (el mismo descuento que usan los demás saltos, más abajo); si no, la primera flecha de
        // llegada no se reconocía como "ya adentro" y se perdía el recorrido entero de un salto.
        const top = r.top + window.scrollY - STOP_OFFSET;
        const bottom = top + mundo.offsetHeight;
        if (from < top - 4 || from > bottom - 4) continue; // la parada de partida no está adentro de este recorrido
        const siguiente = api.actual() + dir;
        if (siguiente < 0 || siguiente >= api.total) break; // ya es el final: seguir de largo, abajo
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        api.ir(siguiente);
        estado.heading = null; // el motor scrollea solo; no hay un "y" de destino fijo que recordar
        estado.lockUntil = now + (reduced ? 160 : 500);
        return true;
      }

      const extras = Array.from(document.querySelectorAll<HTMLElement>("main [data-step]"))
        .map((el) => el.getBoundingClientRect())
        .filter((r) => {
          const top = r.top + window.scrollY;
          const bottom = r.bottom + window.scrollY;
          return !(top >= from + Math.max(0, headerBottom) && bottom <= from + window.innerHeight);
        })
        .map((r) => Math.round(Math.min(maxScroll, Math.max(0, r.top + window.scrollY - STOP_OFFSET))));
      const stops = Array.from(new Set([...stopsOf("main section[id], main footer", maxScroll), ...extras])).sort((a, b) => a - b);
      const target = dir === 1 ? stops.find((y) => y > from + 4) : [...stops].reverse().find((y) => y < from - 4);
      if (target === undefined) return false;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // "instant" (no "auto": "auto" obedece al scroll-behavior: smooth del CSS y se animaría igual)
      window.scrollTo({ top: target, behavior: reduced ? "instant" : "smooth" });
      estado.heading = { y: target, until: now + 1500 };
      estado.lockUntil = now + (reduced ? 120 : 300);
      return true;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
      if (!dir) return;
      const active = document.activeElement;
      if (active && active !== document.body && active !== document.documentElement && active.closest(KEEPS_ARROWS)) return;
      if (go(dir)) e.preventDefault();
    };

    const onPointerDown = (e: PointerEvent) => {
      estado.lastPointer = e.pointerType;
    };

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (estado.lastPointer !== "mouse") return;
      const t = e.target instanceof Element ? e.target : null;
      if (!t || !t.closest("main section, main footer") || t.closest(NOT_BACKGROUND) || hasOwnText(t)) return;
      if ((window.getSelection()?.toString() ?? "") !== "") return; // estaba seleccionando texto
      go(1);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
