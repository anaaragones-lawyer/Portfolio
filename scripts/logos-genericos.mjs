/* Genera el logo genérico del consultorio odontológico (que no tiene uno propio), con la identidad del sitio: una
   muela dentro de un anillo de grabado en azul marino, trazo fino y un rombo borgoña.
   Uso: node scripts/logos-genericos.mjs  →  public/logos/consultorio.png */
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "logos");
mkdirSync(OUT, { recursive: true });

const INK = "#14213D";
const PAPER = "#FCF9F2";
const BURG = "#6E1F31";

const anillo = `
  <circle cx="128" cy="128" r="118" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>
  <circle cx="128" cy="128" r="106" fill="none" stroke="${INK}" stroke-opacity="0.4" stroke-width="2"/>
  <path d="M128 213l9 9l-9 9l-9 -9Z" fill="${BURG}"/>`;

const muela = `
  <path d="M84 70C96 58 112 66 128 70C144 66 160 58 172 70C185 84 178 108 173 130C169 150 168 178 156 184C146 188 142 168 138 146C136 136 120 136 118 146C114 168 110 188 100 184C88 178 87 150 83 130C78 108 71 84 84 70Z"
    fill="${PAPER}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M100 88C108 82 117 84 122 91" fill="none" stroke="${INK}" stroke-opacity="0.45" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M150 96C154 100 156 106 155 112" fill="none" stroke="${INK}" stroke-opacity="0.3" stroke-width="3" stroke-linecap="round"/>`;

const logos = {
  consultorio: muela,
};

for (const [nombre, dibujo] of Object.entries(logos)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">${anillo}${dibujo}</svg>`;
  const info = await sharp(Buffer.from(svg), { density: 192 }).resize(256, 256).png({ compressionLevel: 9 }).toFile(join(OUT, `${nombre}.png`));
  console.log(`${nombre}.png ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
}
