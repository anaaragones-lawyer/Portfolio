"use client";

import type { CSSProperties } from "react";
import { useSite } from "./LanguageProvider";
import firma from "@/content/firma.json";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

/* La firma: el nombre COMPLETO es un solo trazo (content/firma.json, generado por scripts/firma.mjs con el nombre de
   site.nombre), en una única línea: las letras comparten línea de base, tamaño y espaciado natural de la tipografía,
   sin ningún ajuste manual por palabra. FONT_SIZE es el de scripts/firma.mjs en centésimas, como todas las medidas
   del archivo. */
const FONT_SIZE = 26000;
const ANCHO_EM = firma.width / FONT_SIZE;
const ALTO_EM = firma.height / FONT_SIZE;
/* Ocupa el 96 % del ancho disponible de la placa (cqw = % del contenedor), con un tope de 5 rem en escritorio */
const TAMANO_NOMBRE = `min(5rem, ${(96 / ANCHO_EM).toFixed(2)}cqw)`;
/* El velo que descubre la firma (.firma::after en globals.css). Su borde suave va inclinado 102°, como la letra, y mide el
   9 % del largo del degradé: empieza donde la inclinación ya no lo corta abajo (inicio) y termina en el color pleno (fin).
   El margen es lo que el velo asoma a la izquierda del nombre para que ese borde arranque afuera. */
const SENO = Math.sin((102 * Math.PI) / 180);
const COSENO = Math.abs(Math.cos((102 * Math.PI) / 180));
const INICIO_EM = ALTO_EM * COSENO;
const FIN_EM = INICIO_EM + 0.09 * (ANCHO_EM * SENO + ALTO_EM * COSENO);
const VELO = {
  "--velo-inicio": `${INICIO_EM.toFixed(4)}em`,
  "--velo-fin": `${FIN_EM.toFixed(4)}em`,
  "--velo-margen": `${(FIN_EM / SENO).toFixed(4)}em`,
} as CSSProperties;
/* La rúbrica se dibuja en una caja de la misma proporción que el nombre (100 unidades = 1 em), así que se escala sin
   deformarse; alto = 0,4 em. */
const RUBRICA_VB = `0 0 ${Math.round(ANCHO_EM * 100)} 40`;

/* Portada. Ceremonial, por eso es el único momento centrado de la página (el resto va alineado a la izquierda): una
   placa de doble marco, como la carátula de un expediente o un diploma. Dice las dos cosas que importan: la
   orientación (largo plazo) y la disponibilidad (corto plazo). El nombre (un solo trazo, ver arriba) lleva el contorno real de
   sus letras; el h1 lleva el nombre de verdad en aria-label, así que la accesibilidad no depende del dibujo ni de la
   animación. Con "reducir movimiento", o impreso, la firma se ve entera y sólida desde el primer cuadro (ver .firma en
   globals.css). */
export default function Hero() {
  const { portada, nombre } = useSite();

  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="bg-ivory px-4 pb-16 pt-24 sm:px-6 md:px-12 md:pb-24 md:pt-32">
      <div className="plate relative mx-auto max-w-[1120px] px-6 py-12 text-center md:px-16 md:py-24">
        {/* Rombos en las cuatro esquinas del marco */}
        {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"].map((pos) => (
          <span key={pos} aria-hidden="true" className={`absolute ${pos} h-[9px] w-[9px] rotate-45 bg-burgundy`} />
        ))}

        <p className="eyebrow">{portada.eyebrow}</p>

        {/* El nombre va siempre en UNA línea y en UN solo bloque: un único SVG con el trazo completo. El tamaño de letra
           sale del ancho disponible de la placa (cqw), así que se ve entero en cualquier pantalla. El bloque interno
           mide lo que mide el nombre (w-fit) y la rúbrica abarca ese mismo ancho. */}
        <div className="mx-auto mt-7 [container-type:inline-size]">
          <div className="mx-auto w-fit" style={{ fontSize: TAMANO_NOMBRE }}>
            <h1 id="inicio-titulo" aria-label={nombre} className="firma" style={VELO}>
              <svg
                viewBox={`0 0 ${firma.width} ${firma.height}`}
                className="block"
                style={{ width: `${ANCHO_EM}em`, height: `${ALTO_EM}em` }}
                aria-hidden="true"
                focusable="false"
              >
                <path d={firma.d} />
              </svg>
            </h1>

            {/* Rúbrica: el trazo que cierra la firma, de borde a borde del nombre. El grosor va en CSS (más grueso en
               pantallas chicas, donde el dibujo se achica más) */}
            <svg
              viewBox={RUBRICA_VB}
              className="rubrica mt-1 block h-[0.4em] w-full text-burgundy [stroke-width:4] sm:[stroke-width:2.6]"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              <path pathLength={1} d={`M11 27C131 13 246 39 377 23S${Math.round(ANCHO_EM * 100 * 0.76)} 11 ${Math.round(ANCHO_EM * 100 * 0.905)} 20C${Math.round(ANCHO_EM * 100 * 0.945)} 23 ${Math.round(ANCHO_EM * 100 * 0.968)} 16 ${Math.round(ANCHO_EM * 100 - 11)} 9`} />
            </svg>
          </div>
        </div>

        <p
          className="rise mx-auto mt-8 max-w-[52ch] font-display text-2xl font-medium italic text-ink-soft"
          style={d(1)}
        >
          {portada.lema}
        </p>

        {/* Un solo botón, y lleva a otra sección de esta misma página (nunca afuera del sitio): el portfolio solo
           suelta al visitante en Contacto, donde decide si quiere seguir a LinkedIn o escribir por correo. */}
        <div className="rise mt-12 flex justify-center" style={d(2)}>
          <a href="#contacto" className="btn btn-primary w-full sm:w-auto sm:min-w-[240px]">
            {portada.ctaPrincipal}
          </a>
        </div>

        <dl className="rise mt-16 grid gap-8 border-t-4 border-double border-navy/30 pt-12 text-left sm:grid-cols-2" style={d(3)}>
          {portada.pilares.map((p, i) => (
            <div key={i} className={i > 0 ? "sm:border-l-4 sm:border-double sm:border-navy/30 sm:pl-12" : ""}>
              <dt className="eyebrow">{p.rotulo}</dt>
              <dd className="mt-2">
                <span className="display block text-3xl">{p.titulo}</span>
                <span className="mt-2 block max-w-[40ch]">{p.texto}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
