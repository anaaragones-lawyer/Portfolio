/* Sello de Ana: dos anillos de grabado, un anillo con el nombre en el borde y las dos «A» del monograma con un rombo
   en el medio. Las letras son trazos propios (no una fuente), así que el sello se ve igual aunque la tipografía todavía
   no haya cargado, y es el mismo dibujo del ícono de la pestaña (app/icon.svg).

   variant="full": con el texto del borde (intro y retrato). variant="mini": solo anillos y letras (encabezado y pie).
   Cada anillo lleva pathLength="1" para que la animación de trazado (globals.css: .seal-ring) no dependa del radio. */

/* La «A»: pata gruesa a la izquierda, pata fina a la derecha, travesaño fino y remates. Cuadrícula de 64 × 64. */
const A_PATHS = [
  "M29 8H35L21 52H15Z",
  "M35 8H37L51 52H49Z",
  "M25 38H45V39.6H25Z",
  "M11 52H26V54H11Z",
  "M44 52H56V54H44Z",
  "M25 8H31V9.6H25Z",
];

function LetterA({ cx, cy, scale }: { cx: number; cy: number; scale: number }) {
  /* El centro óptico de la letra es (33,5; 31) dentro de la cuadrícula de 64 */
  const tx = cx - 33.5 * scale;
  const ty = cy - 31 * scale;
  return (
    <g transform={`translate(${tx} ${ty}) scale(${scale})`} fill="currentColor">
      {A_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
  );
}

export default function Seal({
  variant = "full",
  id = "sello",
  texto = "ANA CECILIA ARAGONÉS · ESTUDIANTE DE ABOGACÍA · ",
  className,
  statico = false,
}: {
  variant?: "full" | "mini";
  /** Identificador único del trazado del texto (si hay dos sellos "full" en la página, deben llevar ids distintos) */
  id?: string;
  texto?: string;
  className?: string;
  /** Sin animación de trazado (todo visible desde el primer cuadro) */
  statico?: boolean;
}) {
  const full = variant === "full";
  return (
    <svg
      viewBox="0 0 240 240"
      className={`${statico ? "seal-static " : ""}${className ?? ""}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="seal-ring" cx="120" cy="120" r="112" pathLength={1} strokeWidth={full ? 1.6 : 5} />
      <circle className="seal-ring r2" cx="120" cy="120" r="105" pathLength={1} strokeWidth={full ? 0.7 : 2} />
      {full && (
        <>
          <circle className="seal-ring r3" cx="120" cy="120" r="74" pathLength={1} strokeWidth="1.2" />
          <circle className="seal-ring r4" cx="120" cy="120" r="69" pathLength={1} strokeWidth="0.6" />
          <defs>
            <path id={`${id}-anillo`} d="M33 120A87 87 0 1 1 207 120A87 87 0 1 1 33 120" />
          </defs>
          <text
            className="seal-fade"
            fill="currentColor"
            fontSize="11.5"
            fontWeight="600"
            style={{ fontFamily: "var(--font-display), Garamond, Georgia, serif" }}
          >
            <textPath href={`#${id}-anillo`} startOffset="1.5%" textLength="540" lengthAdjust="spacing">
              {texto}
            </textPath>
          </text>
        </>
      )}
      <g className="seal-fade">
        <LetterA cx={full ? 96 : 92} cy={120} scale={full ? 0.9 : 1.35} />
        <LetterA cx={full ? 144 : 148} cy={120} scale={full ? 0.9 : 1.35} />
        <path d="M120 113.5L126.5 120L120 126.5L113.5 120Z" fill="currentColor" />
      </g>
    </svg>
  );
}
