/* Genera la firma de la portada: el contorno del nombre COMPLETO, en una sola línea, tal como lo dibuja la tipografía
   cursiva (Pinyon Script). Es un único <path> (content/firma.json), no una pieza por palabra: las letras comparten
   línea de base, tamaño y espaciado natural de la fuente (con su kerning), así que no hace falta ningún ajuste manual
   para que "Ana Cecilia" y "Aragonés" queden parejas. El nombre sale de `site.nombre` en content/site.ts, así que
   nunca hay que escribirlo dos veces.

   La tipografía (scripts/pinyon-script.ttf, SIL OFL, la misma que sirve next/font/google en el sitio) se procesa acá
   con opentype.js, solo en el momento de generar el archivo: no entra al navegador ni al bundle.

   Uso: node scripts/firma.mjs  →  escribe content/firma.json */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import opentype from "opentype.js";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const FUENTE = join(RAIZ, "scripts", "pinyon-script.ttf");
const FONT_SIZE = 260; // tamaño de generación (unidades arbitrarias; el CSS escala el SVG después)

const nombreMatch = readFileSync(join(RAIZ, "content", "site.ts"), "utf8").match(/\n\s*nombre:\s*"([^"]+)"/);
if (!nombreMatch) throw new Error("No se encontró `nombre:` en content/site.ts");
const texto = nombreMatch[1].trim().replace(/\s+/g, " ");

const font = opentype.parse(readFileSync(FUENTE).buffer);

// Primera pasada: medir el cuadro del texto tal como lo dibuja la tipografía (la línea de base está en y = 0)
const medida = font.getPath(texto, 0, 0, FONT_SIZE).getBoundingBox();
// Segunda pasada: desplazado para que el cuadro empiece en (0, 0), con un pequeño margen (el trazo no se corta)
const margen = FONT_SIZE * 0.035;
const camino = font.getPath(texto, margen - medida.x1, margen - medida.y1, FONT_SIZE);
const width = medida.x2 - medida.x1 + margen * 2;
const height = medida.y2 - medida.y1 + margen * 2;
// Distancia de la línea de base al borde inferior del cuadro, en em: la "g" y la tilde bajan de ella. Sirve para
// ubicar la rúbrica sin chocar con la cola de la "g".
const baseDesdeAbajo = (medida.y2 + margen) / FONT_SIZE;

/* El archivo guarda todo en centésimas enteras y con cada punto relativo al anterior: queda en la mitad de los bytes
   comprimidos, y el trazo viaja dos veces (en el HTML y en el JavaScript). Con enteros, restar no pierde nada. */
const centesimas = (n) => Math.round(Number(n) * 100);
function relativo(d) {
  if (/[^MLQ\d.\s-]/.test(d)) throw new Error("El trazo trae un comando que relativo() no contempla");
  let [x, y, previo, salida] = [0, 0, "", ""];
  for (const [, letra, numeros] of d.matchAll(/([MLQ])([^MLQ]*)/g)) {
    const puntos = numeros.match(/-?[\d.]+/g).map(centesimas);
    salida += (letra === previo ? " " : letra.toLowerCase()) + puntos.map((v, i) => v - (i % 2 ? y : x)).join(" ");
    [x, y] = puntos.slice(-2);
    previo = letra;
  }
  return salida.replaceAll(" -", "-");
}

const firma = {
  texto,
  d: relativo(camino.toPathData(2)),
  width: centesimas(width),
  height: centesimas(height),
  baseDesdeAbajo: Math.round(baseDesdeAbajo * 1000) / 1000,
};

writeFileSync(join(RAIZ, "content", "firma.json"), JSON.stringify(firma, null, 2) + "\n");
console.log(`"${firma.texto}": ${firma.width} × ${firma.height} centésimas (${(width / FONT_SIZE).toFixed(3)} em de ancho, ${(height / FONT_SIZE).toFixed(3)} em de alto)`);
console.log("content/firma.json escrito");
