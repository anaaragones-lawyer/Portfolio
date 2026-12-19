"use client";

import { useEffect, useRef } from "react";
import { registrarEstaciones, quitarEstaciones } from "@/lib/estacionesPuente";

type Punto = [number, number];
type Ventana = [number, number, number, number];

/* Una estación del recorrido, ya en la forma que lee el motor */
export type Escena = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  tags: string[];
  /** Imágenes transparentes: la base y lo que flota encima (escritorio y celular) */
  still: string;
  stillMobile: string;
  base: string;
  baseMobile: string;
  float: string;
  floatMobile: string;
  /** Cuánto más rápido que la base escala la capa flotante (1 = sin paralaje) */
  depth: number;
  /** Ventana del dibujo que muestra cada imagen y punto de foco, en unidades de escena (cuadro de 1600 × 1000) */
  view: Ventana;
  viewMobile: Ventana;
  focusPt: Punto;
  focus: Punto;
  focusMobile: Punto;
  zoom: number;
  scroll: number;
  linger: number;
};
export type Portal = { kind: "dive"; at: Punto };

/* Monta el motor scroll-world (https://github.com/oso95/scroll-world, MIT; copia adaptada en lib/scroll-world/) en su modo
   de capas: la cámara se zambulle por un portal de cada escena y la siguiente crece desde ahí, y los objetos flotantes
   se mueven más rápido que el fondo. Todo es función de la posición del scroll: subir reproduce los mismos cuadros al
   revés.
   Optimización: no se descarga ni se ejecuta nada hasta que la sección está a una pantalla de distancia (observador con
   margen de 100 %). El alto de la sección ya está reservado por CSS, así que montar no corre el contenido. El motor
   entra con import(): no forma parte del JS inicial.
   Navegación con flechas: se registra en estacionesPuente (lib/estacionesPuente.ts) para que SectionStepper, al
   apretar una flecha adentro del recorrido, pase a la estación siguiente o anterior (nunca se salta ninguna) y solo
   siga a la sección de después al llegar al final. */
export default function ScrollWorld({ escenas, portales }: { escenas: Escena[]; portales: Portal[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    const section = host?.closest<HTMLElement>(".world");
    if (!host || !section) return;
    let api: { destroy: () => void; jumpTo: (i: number) => void } | undefined;
    let cancelled = false;
    let indiceActual = 0; // lo mantiene al día onSceneChange; de ahí lee SectionStepper con estacionesDe()

    const montar = () => {
      import("@/lib/scroll-world/scrub-engine.js").then(({ mountScrollWorld }) => {
        if (cancelled) return;
        // La sección se marca como lista ANTES de montar: si el contenedor está en display:none, el motor mide 0
        section.dataset.ready = "true";
        api = mountScrollWorld(host, {
          sections: escenas,
          seams: portales,
          seamScroll: 0.32,
          crossfade: 0.34,
          atmosphere: false,
          route: true,
          stillsOnly: true,
          onSceneChange: (i: number) => {
            indiceActual = i;
          },
        });
        registrarEstaciones(section, {
          total: escenas.length,
          actual: () => indiceActual,
          ir: (i) => api?.jumpTo(i),
        });
      });
    };

    const io = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        io.disconnect();
        montar();
      },
      { rootMargin: "100% 0px 100% 0px" },
    );
    io.observe(section);

    return () => {
      cancelled = true;
      io.disconnect();
      api?.destroy();
      quitarEstaciones(section);
      delete section.dataset.ready;
    };
  }, [escenas, portales]);

  return <div ref={ref} className="world__mount" />;
}
