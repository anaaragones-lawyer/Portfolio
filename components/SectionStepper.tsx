"use client";

import { useEffect, useRef } from "react";

/* Navegación con las flechas (↓ → avanzan; ↑ ← retroceden) y con un clic de mouse en el fondo vacío; a propósito no
   se anuncia en la página (ni texto, ni ícono, ni pista: es para quien lo descubre). Adaptado de la receta de
   Matías (reutilizable/codigo/navegacion-oculta-secciones, portfoliobellido y su /fitness) en modo "sections": de
   sección completa en sección completa (main section[id], el footer).

   No interfiere con un control enfocado (link, botón, campo, el menú), un texto seleccionado ni teclas modificadoras.
   En el celular un toque no hace nada (ahí se toca el fondo sin querer). Con "reducir movimiento", el salto es
   instantáneo. */

/* Lo que NO es fondo: controles, placas, listas y figuras */
const NOT_BACKGROUND =
  "a,button,input,textarea,select,label,summary,form,[role=button],[role=link],[role=tab],[role=slider],[role=dialog],[contenteditable=true],article,.plate,figure,li,ul,ol,dl,table,img,svg,video,canvas,iframe";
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
