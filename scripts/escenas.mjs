/* Genera las cuatro escenas del recorrido en capas (public/recorrido/) y su geometría (content/recorrido.json).
   Cada escena se compone de DOS imágenes transparentes del mismo tamaño:
     - escena-N-base:  el objeto principal sobre su losa («isla»), dibujado en proyección oblicua (se ve el frente, un
                       costado y la tapa) con sombreado de grabado.
     - escena-N-float: lo que flota por encima (hojas, pluma, sello, mazo). El motor la escala más rápido que la base:
                       al scrollear se separa y da paralaje (efecto 2.5D).
   Más las versiones para celular (-m), que son el MISMO dibujo mirado por una ventana vertical distinta.
   Dibujos de línea y sombreado en SVG; se pasan a WebP con transparencia (servir SVG con cientos de trazos cuesta
   tiempo de pintura en el celular). Sin texto dentro de las imágenes.
   El motor trabaja en «unidades de escena»: el cuadro de escritorio es de 1600 × 1000. Los puntos de la cámara se
   calculan acá desde coordenadas locales de cada dibujo y se escriben en content/recorrido.json.
   Uso: node scripts/escenas.mjs */
import sharp from "sharp";
import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(RAIZ, "public", "recorrido");
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(OUT)) rmSync(join(OUT, f)); // las imágenes viejas (sin capas) no se usan más

const INK = "#14213D";
const PAPER = "#FCF9F2";
const PARCH = "#EEE6D4";
const SHADE = "#D8CFBB";
const BURG = "#6E1F31";

const line = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const fine = (o = 0.5, w = 1.6) => `stroke="${INK}" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round" fill="none"`;

const DEFS = `
  <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <line x1="0" y1="0" x2="0" y2="8" stroke="${INK}" stroke-width="1.3" stroke-opacity="0.55"/>
  </pattern>
  <pattern id="hatch2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
    <line x1="0" y1="0" x2="0" y2="6" stroke="${INK}" stroke-width="1.1" stroke-opacity="0.4"/>
  </pattern>
  <linearGradient id="gCol" x1="0" x2="1">
    <stop offset="0" stop-color="#FFFDF8"/><stop offset="0.55" stop-color="#F1EBDB"/><stop offset="1" stop-color="#C9BFA7"/>
  </linearGradient>
  <linearGradient id="gNavy" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#26396A"/><stop offset="1" stop-color="#0E1A36"/>
  </linearGradient>
  <linearGradient id="gBurg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#8E2C43"/><stop offset="1" stop-color="#561626"/>
  </linearGradient>
  <linearGradient id="gPageL" x1="0" x2="1">
    <stop offset="0" stop-color="${INK}" stop-opacity="0"/><stop offset="0.68" stop-color="${INK}" stop-opacity="0.03"/><stop offset="1" stop-color="${INK}" stop-opacity="0.24"/>
  </linearGradient>
  <linearGradient id="gPageR" x1="1" x2="0">
    <stop offset="0" stop-color="${INK}" stop-opacity="0"/><stop offset="0.68" stop-color="${INK}" stop-opacity="0.03"/><stop offset="1" stop-color="${INK}" stop-opacity="0.24"/>
  </linearGradient>
  <filter id="blur" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="drop" x="-40%" y="-30%" width="180%" height="190%">
    <feDropShadow dx="0" dy="22" stdDeviation="13" flood-color="${INK}" flood-opacity="0.3"/>
  </filter>`;

/* ── Volumen: proyección oblicua ──────────────────────────────────────────────────────────────────────────────
   V es el desplazamiento de un nivel de profundidad. box() dibuja frente, tapa y costado derecho. */
const V = [40, -26];
function box(x, y, w, h, d, { front = PAPER, top = PARCH, side = SHADE, hatchTop = true, sw = 2.4 } = {}) {
  const dx = V[0] * d;
  const dy = V[1] * d;
  const st = `stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"`;
  const tapa = `${x},${y} ${x + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w},${y}`;
  const lado = `${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + h + dy} ${x + w},${y + h}`;
  return (
    `<polygon points="${tapa}" fill="${top}" ${st}/>` +
    (hatchTop ? `<polygon points="${tapa}" fill="url(#hatch2)" opacity="0.45"/>` : "") +
    `<polygon points="${lado}" fill="${side}" ${st}/>` +
    `<polygon points="${lado}" fill="url(#hatch)" opacity="0.5"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${front}" ${st}/>`
  );
}

/* La losa (la «isla»): una placa gruesa con la tapa de pergamino y el frente azul marino, y su sombra desfocada */
function losa(y, w = 940) {
  const x = -w / 2;
  return (
    `<ellipse cx="60" cy="${y + 78}" rx="${w * 0.58}" ry="30" fill="${INK}" opacity="0.26" filter="url(#blur)"/>` +
    box(x, y, w, 36, 2.4, { front: "url(#gNavy)", top: PARCH, side: "#16264A" }) +
    `<path d="M${x + 14} ${y + 14}H${x + w - 14}" stroke="#F7F2E8" stroke-opacity="0.25" stroke-width="1.6"/>`
  );
}

/* ── Objetos que flotan (capa float) ──────────────────────────────────────────────────────────────────────────── */
function hoja(w = 150, h = 196) {
  const lineas = [];
  for (let i = 0; i < 6; i++) lineas.push(`<path d="M18 ${48 + i * 20}H${w - 24 - (i % 3) * 14}" stroke="${INK}" stroke-opacity="0.5" stroke-width="2.6" stroke-linecap="round"/>`);
  return (
    `<g filter="url(#drop)">` +
    `<path d="M0 0H${w - 34}L${w} 34V${h}H0Z" fill="${PAPER}" ${line}/>` +
    `<path d="M${w - 34} 0V34H${w}" fill="${PARCH}" ${line}/>` +
    `<path d="M18 22H${w - 70}" stroke="${BURG}" stroke-width="6" stroke-linecap="round"/>` +
    lineas.join("") +
    `<circle cx="${w * 0.7}" cy="${h - 42}" r="17" fill="url(#gBurg)" ${line}/>` +
    `</g>`
  );
}

function pluma() {
  const barbas = [];
  for (let i = 1; i < 9; i++) {
    const y = -i * 30;
    barbas.push(`<path d="M${4 + i * 0.7} ${y + 6}L${30 - i * 2} ${y - 14}M${3 + i * 0.7} ${y + 6}L${-26 + i * 2} ${y - 14}" ${fine(0.4, 1.6)}/>`);
  }
  return (
    `<g filter="url(#drop)">` +
    `<path d="M0 0C52 -38 70 -156 14 -306C-40 -190 -52 -50 0 0Z" fill="${PAPER}" ${line}/>` +
    `<path d="M0 0C-52 -50 -40 -190 14 -306C-6 -170 -10 -60 0 0Z" fill="url(#gCol)" opacity="0.8"/>` +
    barbas.join("") +
    `<path d="M0 0C6 -100 8 -200 14 -306" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>` +
    `<path d="M0 0L-8 58L10 44Z" fill="${INK}" ${line}/>` +
    `</g>`
  );
}

function sello() {
  return (
    `<g filter="url(#drop)">` +
    `<rect x="-62" y="86" width="124" height="34" rx="6" fill="url(#gNavy)" ${line}/>` +
    `<rect x="-22" y="-6" width="44" height="94" fill="${PARCH}" ${line}/>` +
    `<rect x="-22" y="-6" width="44" height="94" fill="url(#hatch)" opacity="0.38"/>` +
    `<circle cx="0" cy="-30" r="34" fill="url(#gBurg)" ${line}/>` +
    `<circle cx="0" cy="-30" r="22" fill="none" stroke="${PAPER}" stroke-opacity="0.45" stroke-width="2"/>` +
    `</g>`
  );
}

function mazo() {
  return (
    `<g filter="url(#drop)">` +
    `<rect x="-14" y="26" width="28" height="210" rx="12" fill="url(#gCol)" ${line}/>` +
    `<rect x="-14" y="26" width="28" height="210" rx="12" fill="url(#hatch)" opacity="0.2"/>` +
    `<rect x="-84" y="-34" width="168" height="66" rx="14" fill="url(#gBurg)" ${line}/>` +
    `<rect x="-60" y="-34" width="14" height="66" fill="${PAPER}" fill-opacity="0.8" ${line}/>` +
    `<rect x="46" y="-34" width="14" height="66" fill="${PAPER}" fill-opacity="0.8" ${line}/>` +
    `<path d="M-90 -18H-84M84 -18H90" stroke="${INK}" stroke-width="2"/>` +
    `</g>`
  );
}

function tilde(r = 30) {
  return (
    `<g filter="url(#drop)"><circle r="${r}" fill="url(#gBurg)" ${line}/>` +
    `<path d="M${-r * 0.4} ${r * 0.02}l${r * 0.28} ${r * 0.3}l${r * 0.55} ${-r * 0.62}" fill="none" stroke="${PAPER}" stroke-width="${r * 0.2}" stroke-linecap="round" stroke-linejoin="round"/></g>`
  );
}

const en = (x, y, rot, s, dib) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${dib}</g>`;

/* ── Escena 1: la fachada ─────────────────────────────────────────────────────────────────────────────────────── */
function fachadaBase() {
  const g = [];
  g.push(losa(300));
  const dx = V[0] * 1.8;
  const dy = V[1] * 1.8;
  // costado derecho del edificio: muro, entablamento, cornisa y faldón del techo
  g.push(`<polygon points="330,-138 ${330 + dx},${-138 + dy} ${330 + dx},${236 + dy} 330,236" fill="${SHADE}" ${line}/>`);
  g.push(`<polygon points="330,-138 ${330 + dx},${-138 + dy} ${330 + dx},${236 + dy} 330,236" fill="url(#hatch)" opacity="0.5"/>`);
  for (const t of [0.22, 0.56]) {
    const x1 = 330 + dx * t;
    const x2 = 330 + dx * (t + 0.18);
    g.push(`<polygon points="${x1},${-40 + dy * t} ${x2},${-40 + dy * (t + 0.18)} ${x2},${80 + dy * (t + 0.18)} ${x1},${80 + dy * t}" fill="#1B2B4D" ${line}/>`);
  }
  g.push(`<polygon points="384,-208 ${384 + dx},${-208 + dy} ${384 + dx},${-138 + dy} 384,-138" fill="${SHADE}" ${line}/>`);
  g.push(`<polygon points="396,-224 ${396 + dx},${-224 + dy} ${396 + dx},${-208 + dy} 396,-208" fill="${PAPER}" ${line}/>`);
  g.push(`<polygon points="0,-336 396,-224 ${396 + dx},${-224 + dy} ${dx},${-336 + dy}" fill="${PARCH}" ${line}/>`);
  g.push(`<polygon points="0,-336 396,-224 ${396 + dx},${-224 + dy} ${dx},${-336 + dy}" fill="url(#hatch2)" opacity="0.7"/>`);
  // escalones
  for (let k = 0; k < 4; k++) {
    const hw = 400 - k * 16;
    g.push(`<rect x="${-hw}" y="${284 - k * 16}" width="${hw * 2}" height="16" fill="${PAPER}" ${line}/>`);
    g.push(`<rect x="${-hw}" y="${284 - k * 16}" width="${hw * 2}" height="16" fill="url(#hatch2)" opacity="${0.12 + k * 0.04}"/>`);
  }
  // muro del fondo con ventanas
  g.push(`<rect x="-330" y="-138" width="660" height="374" fill="${PARCH}" ${line}/>`);
  g.push(`<rect x="-330" y="-138" width="660" height="374" fill="url(#hatch2)" opacity="0.8"/>`);
  g.push(`<rect x="-330" y="-138" width="660" height="18" fill="url(#hatch)" opacity="0.7"/>`);
  for (const wx of [-240, -120, 120, 240]) {
    g.push(`<rect x="${wx - 24}" y="-40" width="48" height="120" fill="#1B2B4D" ${line}/>`);
    g.push(`<path d="M${wx} -40V80M${wx - 24} 20H${wx + 24}" stroke="${PAPER}" stroke-opacity="0.55" stroke-width="2"/>`);
    g.push(`<rect x="${wx - 30}" y="80" width="60" height="8" fill="${PAPER}" ${line}/>`);
  }
  // puerta central
  g.push(`<rect x="-33" y="78" width="66" height="158" fill="url(#gNavy)" ${line}/>`);
  for (const [px, py, ph] of [[-26, 88, 62], [3, 88, 62], [-26, 160, 66], [3, 160, 66]]) {
    g.push(`<rect x="${px}" y="${py}" width="23" height="${ph}" fill="none" stroke="${PAPER}" stroke-opacity="0.45" stroke-width="2"/>`);
  }
  g.push(`<circle cx="-9" cy="156" r="3.4" fill="${BURG}"/><circle cx="9" cy="156" r="3.4" fill="${BURG}"/>`);
  g.push(`<rect x="-41" y="68" width="82" height="12" fill="${PAPER}" ${line}/>`);
  // columnas (con relieve cilíndrico)
  for (const x of [-300, -180, -60, 60, 180, 300]) {
    g.push(`<polygon points="${x - 19},-110 ${x + 19},-110 ${x + 24},224 ${x - 24},224" fill="url(#gCol)" ${line}/>`);
    for (const dxf of [-9, 0, 9]) g.push(`<path d="M${x + dxf * 0.8} -104L${x + dxf * 1.2} 218" ${fine(0.34, 1.5)}/>`);
    g.push(`<polygon points="${x - 19},-110 ${x - 27},-124 ${x + 27},-124 ${x + 19},-110" fill="url(#gCol)" ${line}/>`);
    g.push(`<rect x="${x - 33}" y="-138" width="66" height="14" fill="${PAPER}" ${line}/>`);
    g.push(`<rect x="${x - 30}" y="212" width="60" height="12" fill="url(#gCol)" ${line}/>`);
    g.push(`<rect x="${x - 34}" y="224" width="68" height="12" fill="${PAPER}" ${line}/>`);
  }
  // entablamento y frontón
  g.push(`<rect x="-384" y="-178" width="768" height="40" fill="${PAPER}" ${line}/>`);
  g.push(`<rect x="-384" y="-178" width="768" height="40" fill="url(#hatch2)" opacity="0.18"/>`);
  g.push(`<rect x="-384" y="-208" width="768" height="30" fill="${PAPER}" ${line}/>`);
  for (let x = -360; x <= 360; x += 48) g.push(`<path d="M${x - 5} -204V-182M${x} -204V-182M${x + 5} -204V-182" ${fine(0.55, 2)}/>`);
  g.push(`<rect x="-396" y="-224" width="792" height="16" fill="${PAPER}" ${line}/>`);
  g.push(`<polygon points="-396,-224 396,-224 0,-336" fill="${PAPER}" ${line}/>`);
  g.push(`<polygon points="-352,-232 352,-232 0,-318" fill="${PARCH}" stroke="${INK}" stroke-opacity="0.5" stroke-width="1.6"/>`);
  g.push(`<polygon points="-352,-232 352,-232 0,-318" fill="url(#hatch2)"/>`);
  g.push(`<circle cx="0" cy="-262" r="21" fill="${PAPER}" stroke="${BURG}" stroke-width="4"/>`);
  g.push(`<circle cx="0" cy="-262" r="8" fill="${BURG}"/>`);
  return g.join("");
}
const fachadaFloat = () =>
  en(-400, -330, -12, 1, hoja()) + en(430, -280, 13, 0.95, hoja(140, 184)) + en(520, 60, 9, 0.7, hoja(140, 184)) + en(70, -420, 0, 0.7, tilde(34));

/* ── Escena 2: el códice abierto ──────────────────────────────────────────────────────────────────────────────── */
function codiceBase() {
  const g = [];
  g.push(losa(300, 1000));
  g.push(`<ellipse cx="0" cy="302" rx="470" ry="20" fill="${INK}" opacity="0.2" filter="url(#blur)"/>`);
  // cubierta con espesor
  g.push(`<rect x="-440" y="-222" width="880" height="526" rx="12" fill="#0A1430" ${line}/>`);
  g.push(`<rect x="-440" y="-246" width="880" height="526" rx="12" fill="url(#gNavy)" ${line}/>`);
  g.push(`<rect x="-428" y="-234" width="856" height="502" rx="7" fill="none" stroke="${PAPER}" stroke-opacity="0.32" stroke-width="2"/>`);
  const pagina = (s) => `M${s * 410},-226C${s * 300},-236 ${s * 120},-236 ${s * 8},-212L${s * 8},246C${s * 120},228 ${s * 300},228 ${s * 410},240Z`;
  for (const s of [-1, 1]) {
    for (let k = 3; k >= 1; k--) g.push(`<path d="${pagina(s)}" transform="translate(${s * k * 3} ${k * 4})" fill="${k % 2 ? PARCH : PAPER}" stroke="${INK}" stroke-opacity="0.55" stroke-width="1.6"/>`);
    g.push(`<path d="${pagina(s)}" fill="${PAPER}" ${line}/>`);
    g.push(`<path d="${pagina(s)}" fill="url(#${s < 0 ? "gPageL" : "gPageR"})"/>`);
  }
  g.push(`<path d="M0,-216V248" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`);
  const lineas = (x0, x1, y0, n, cortes) => {
    let out = "";
    for (let i = 0; i < n; i++) {
      const y = y0 + i * 27;
      const fin = cortes.includes(i) ? x0 + (x1 - x0) * 0.46 : x1 - (i % 3) * 12;
      const ini = i === 0 ? x0 + 46 : x0;
      out += `<path d="M${ini} ${y}H${fin}" stroke="${INK}" stroke-opacity="0.55" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    return out;
  };
  g.push(`<path d="M-290 -180H-130" stroke="${BURG}" stroke-width="7" stroke-linecap="round"/>`);
  g.push(`<rect x="-370" y="-146" width="38" height="38" fill="url(#gBurg)"/>`);
  g.push(lineas(-370, -50, -130, 12, [5, 11]));
  g.push(`<path d="M130 -180H290" stroke="${BURG}" stroke-width="7" stroke-linecap="round"/>`);
  g.push(lineas(50, 370, -130, 8, [7]));
  g.push(`<path d="M50 112H210" stroke="${INK}" stroke-opacity="0.55" stroke-width="2.6" stroke-linecap="round"/>`);
  g.push(`<circle cx="296" cy="164" r="38" fill="url(#gBurg)" ${line}/>`);
  g.push(`<circle cx="296" cy="164" r="28" fill="none" stroke="${PAPER}" stroke-opacity="0.6" stroke-width="2"/>`);
  g.push(`<path d="M296 148L312 164L296 180L280 164Z" fill="${PAPER}" fill-opacity="0.85"/>`);
  g.push(`<polygon points="-12,240 14,240 14,340 1,316 -12,340" fill="url(#gBurg)" ${line}/>`);
  return g.join("");
}
const codiceFloat = () => en(330, -90, 34, 1.1, pluma()) + en(-460, -250, -10, 0.85, hoja(140, 184)) + en(470, 170, 10, 0.6, tilde(34));

/* ── Escena 3: la agenda ──────────────────────────────────────────────────────────────────────────────────────── */
function agendaBase() {
  const g = [];
  g.push(losa(268, 860));
  g.push(`<ellipse cx="0" cy="270" rx="380" ry="16" fill="${INK}" opacity="0.2" filter="url(#blur)"/>`);
  g.push(box(-300, -270, 600, 530, 0.55, { front: PAPER, top: PARCH, side: SHADE }));
  for (let i = 1; i <= 4; i++) g.push(`<path d="M300 ${-270 + i * 100}l${V[0] * 0.55} ${V[1] * 0.55}" ${fine(0.35, 1.4)}/>`);
  g.push(`<rect x="-300" y="-270" width="600" height="86" fill="url(#gNavy)" ${line}/>`);
  g.push(`<path d="M-250 -230H-130M-250 -208H-190" stroke="${PAPER}" stroke-opacity="0.8" stroke-width="5" stroke-linecap="round"/>`);
  g.push(`<path d="M250 -226L266 -210L250 -194L234 -210Z" fill="#B24A62"/>`);
  for (let i = 0; i < 6; i++) {
    const x = -225 + i * 90;
    g.push(`<rect x="${x - 7}" y="-298" width="14" height="48" rx="7" fill="url(#gCol)" ${line}/>`);
  }
  for (let c = 0; c < 7; c++) g.push(`<path d="M${-280 + c * 80 + 22} -160H${-280 + c * 80 + 58}" ${fine(0.55, 4)}/>`);
  for (let r = 0; r <= 5; r++) g.push(`<path d="M-280 ${-134 + r * 58}H280" ${fine(0.28, 1.6)}/>`);
  for (let c = 0; c <= 7; c++) g.push(`<path d="M${-280 + c * 80} -134V156" ${fine(0.28, 1.6)}/>`);
  const turnos = [[0, 2, 44], [1, 4, 30], [2, 1, 52], [2, 5, 36], [3, 3, 48], [4, 0, 28], [4, 6, 40], [1, 0, 34]];
  for (const [r, c, w] of turnos) g.push(`<path d="M${-280 + c * 80 + 14} ${-134 + r * 58 + 38}h${w}" stroke="${INK}" stroke-opacity="0.6" stroke-width="5" stroke-linecap="round"/>`);
  g.push(`<circle cx="${-280 + 2 * 80 + 40}" cy="${-134 + 58 + 29}" r="24" fill="none" stroke="${BURG}" stroke-width="4"/>`);
  g.push(`<path d="M${-280 + 4 * 80 + 24} ${-134 + 2 * 58 + 28}l10 10l20 -22" fill="none" stroke="${BURG}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`);
  g.push(`<circle cx="-170" cy="205" r="46" fill="none" stroke="${BURG}" stroke-width="5" opacity="0.9"/>`);
  g.push(`<circle cx="-170" cy="205" r="36" fill="none" stroke="${BURG}" stroke-width="2" opacity="0.9"/>`);
  g.push(`<path d="M-170 190L-155 205L-170 220L-185 205Z" fill="${BURG}" opacity="0.9"/>`);
  return g.join("");
}
const agendaFloat = () => en(300, 30, -9, 1.05, sello()) + en(-300, -360, 0, 1, tilde(34)) + en(400, -250, 0, 0.8, tilde(34)) + en(-470, 150, -8, 0.8, hoja(140, 184));

/* ── Escena 4: la balanza sobre los códigos ───────────────────────────────────────────────────────────────────── */
function balanzaBase() {
  const g = [];
  g.push(losa(286, 900));
  g.push(`<ellipse cx="0" cy="288" rx="330" ry="16" fill="${INK}" opacity="0.2" filter="url(#blur)"/>`);
  g.push(box(-270, 226, 540, 52, 1.0, { front: PAPER, top: PARCH, side: SHADE }));
  g.push(`<path d="M-250 244H250M-250 260H250" ${fine(0.4, 1.6)}/>`);
  g.push(box(-220, 180, 440, 46, 0.85, { front: "url(#gBurg)", top: "#E8DCC8", side: "#4A1220" }));
  g.push(`<path d="M-190 196H190M-190 210H190" stroke="${PAPER}" stroke-opacity="0.4" stroke-width="1.8"/>`);
  g.push(box(-170, 136, 340, 44, 0.7, { front: "url(#gNavy)", top: "#E8DCC8", side: "#0E1A36" }));
  g.push(`<path d="M-140 150H140M-140 164H140" stroke="${PAPER}" stroke-opacity="0.35" stroke-width="1.8"/>`);
  g.push(`<polygon points="-46,136 46,136 30,110 -30,110" fill="url(#gCol)" ${line}/>`);
  g.push(`<rect x="-17" y="-232" width="34" height="344" fill="url(#gCol)" ${line}/>`);
  g.push(`<path d="M-9 -220V104" ${fine(0.35, 1.5)}/>`);
  g.push(`<path d="M-340 -246Q-340 -262 -324 -262H324Q340 -262 340 -246Q340 -230 324 -230H-324Q-340 -230 -340 -246Z" fill="url(#gCol)" ${line}/>`);
  g.push(`<circle cx="-340" cy="-246" r="11" fill="url(#gBurg)" ${line}/><circle cx="340" cy="-246" r="11" fill="url(#gBurg)" ${line}/>`);
  g.push(`<circle cx="0" cy="-246" r="22" fill="url(#gBurg)" ${line}/>`);
  g.push(`<circle cx="0" cy="-246" r="9" fill="${PAPER}"/>`);
  g.push(`<circle cx="0" cy="-286" r="14" fill="url(#gCol)" ${line}/>`);
  g.push(`<path d="M0 -272V-262" ${line}/>`);
  for (const s of [-1, 1]) {
    const x = s * 330;
    g.push(`<path d="M${x} -235L${x - 96} 12M${x} -235L${x + 96} 12M${x} -235L${x} 22" ${fine(0.8, 2)}/>`);
    g.push(`<path d="M${x - 108} 14Q${x - 100} 98 ${x} 102Q${x + 100} 98 ${x + 108} 14Z" fill="url(#gCol)" ${line}/>`);
    g.push(`<ellipse cx="${x}" cy="14" rx="108" ry="20" fill="${PARCH}" ${line}/>`);
    g.push(`<ellipse cx="${x}" cy="15" rx="92" ry="14" fill="url(#hatch2)" opacity="0.6"/>`);
    g.push(`<path d="M${x - 108} 14Q${x} -8 ${x + 108} 14" ${fine(0.0, 1)}/>`);
  }
  return g.join("");
}
const balanzaFloat = () => en(440, -330, 26, 0.9, mazo()) + en(-330, -300, -9, 0.85, hoja(140, 184)) + en(0, -395, 0, 0.95, tilde(36)) + en(470, 90, 7, 0.6, hoja(140, 184));

/* ── Composición y salida ─────────────────────────────────────────────────────────────────────────────────────── */
// CX, CY: dónde cae el centro del dibujo en el cuadro de escritorio (1600 × 1000, el texto va a la izquierda).
const CX = 1060;
const CY = 500;
const VIEW_D = [0, 0, 1600, 1000];
const VIEW_M = [CX - 600, -100, 1200, 2000]; // ventana vertical del mismo dibujo para el celular (relación 0,6)

const ESCENAS = [
  { id: "practica", base: fachadaBase, flota: fachadaFloat, centro: [40, -15], s: 0.94, foco: [0, 140], portal: [0, 160], depth: 1.45, zoom: 0.5 },
  { id: "facultad", base: codiceBase, flota: codiceFloat, centro: [0, -10], s: 0.88, foco: [-210, -80], portal: [296, 164], depth: 1.5, zoom: 0.42 },
  { id: "gestion", base: agendaBase, flota: agendaFloat, centro: [10, -10], s: 1.1, foco: [-70, -40], portal: [-170, 205], depth: 1.45, zoom: 0.45 },
  { id: "civil", base: balanzaBase, flota: balanzaFloat, centro: [0, -20], s: 0.98, foco: [0, -246], portal: [0, -246], depth: 1.4, zoom: 0.4 },
];

function svg(viewBox, w, h, e, dibujo) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${viewBox.join(" ")}">
    <defs>${DEFS}</defs>
    <g transform="translate(${CX - e.centro[0] * e.s} ${CY - e.centro[1] * e.s}) scale(${e.s})">${dibujo()}</g>
  </svg>`;
}
const aEscena = (e, p) => [Math.round(CX + (p[0] - e.centro[0]) * e.s), Math.round(CY + (p[1] - e.centro[1]) * e.s)];

const geometria = [];
for (let i = 0; i < ESCENAS.length; i++) {
  const e = ESCENAS[i];
  const n = i + 1;
  const salidas = [
    ["base", e.base, VIEW_D, 1920, 1200, ""],
    ["base", e.base, VIEW_M, 720, 1200, "-m"],
    ["float", e.flota, VIEW_D, 1920, 1200, ""],
    ["float", e.flota, VIEW_M, 720, 1200, "-m"],
  ];
  let kb = 0;
  for (const [capa, dib, view, w, h, suf] of salidas) {
    const info = await sharp(Buffer.from(svg(view, w, h, e, dib)), { density: 96 })
      .webp({ quality: 74, alphaQuality: 80, effort: 5 })
      .toFile(join(OUT, `escena-${n}-${capa}${suf}.webp`));
    kb += info.size / 1024;
  }
  console.log(`escena ${n} (${e.id}): ${Math.round(kb)} KB en 4 imágenes`);
  geometria.push({
    id: e.id,
    imagenes: `/recorrido/escena-${n}`,
    view: VIEW_D,
    viewMovil: VIEW_M,
    focusPt: aEscena(e, e.foco),
    portal: aEscena(e, e.portal),
    depth: e.depth,
    zoom: e.zoom,
  });
}
writeFileSync(join(RAIZ, "content", "recorrido.json"), JSON.stringify(geometria, null, 2) + "\n");
console.log("content/recorrido.json escrito");
