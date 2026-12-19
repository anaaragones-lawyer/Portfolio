/* Ornamento de grabado: dos filetes que se trazan desde los extremos hasta el centro y un rombo flanqueado por dos
   puntos que se estampa al final. Toma el color del texto (currentColor): en los títulos se tiñe con text-burgundy, en
   las secciones oscuras con el marfil. Las clases fl-* animan la entrada (globals.css) cuando el ornamento está
   dentro de un [data-reveal]; fuera de uno se ve completo. */
import type { CSSProperties } from "react";

export default function Fleuron({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 240 16" className={className} style={style} fill="none" stroke="currentColor" aria-hidden="true" focusable="false">
      <path className="fl-line" pathLength={1} d="M0 8H98" strokeWidth="1" />
      <path className="fl-line" pathLength={1} d="M240 8H142" strokeWidth="1" />
      <path className="fl-line" pathLength={1} d="M0 4.5H70" strokeWidth="0.5" opacity="0.6" />
      <path className="fl-line" pathLength={1} d="M240 4.5H170" strokeWidth="0.5" opacity="0.6" />
      <path className="fl-gem" d="M120 2L126 8L120 14L114 8Z" fill="currentColor" stroke="none" />
      <circle className="fl-gem" cx="105" cy="8" r="1.8" fill="currentColor" stroke="none" />
      <circle className="fl-gem" cx="135" cy="8" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
