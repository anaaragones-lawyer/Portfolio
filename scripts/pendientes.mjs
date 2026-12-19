/* Lista los datos pendientes de content/site.ts (los escritos como [[Completar: …]]), con su línea.
   Uso: npm run pendientes. Termina con código 1 si queda alguno, así se puede usar como chequeo antes de publicar. */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const aqui = dirname(fileURLToPath(import.meta.url));
const archivo = join(aqui, "..", "content", "site.ts");
const texto = readFileSync(archivo, "utf8");

// Los comentarios de bloque explican la marca: se vacían (conservando los saltos de línea) para no contarlos como datos
const sinComentarios = texto.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));

const re = /\[\[(.+?)\]\]/g;
const hallados = [];
sinComentarios.split("\n").forEach((linea, i) => {
  if (linea.trim().startsWith("//")) return;
  for (const m of linea.matchAll(re)) hallados.push({ n: i + 1, texto: m[1] });
});

if (hallados.length === 0) {
  console.log("Sin datos pendientes en content/site.ts.");
} else {
  console.log(`Datos pendientes en content/site.ts: ${hallados.length}\n`);
  for (const h of hallados) console.log(`  línea ${String(h.n).padStart(3)}  ${h.texto}`);
  console.log("\nReemplazar cada [[…]] por el dato real (sin los corchetes dobles) o borrar la línea.");
  process.exitCode = 1;
}
