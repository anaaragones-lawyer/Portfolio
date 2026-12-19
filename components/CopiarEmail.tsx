"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { useSite } from "./LanguageProvider";

/* Copia el correo al portapapeles con un clic (o Enter/Espacio: es un <button>, no un enlace). No todo el que entra
   al portfolio tiene un cliente de correo configurado en ese dispositivo, así que lo más útil es dejar el dato listo
   para pegar donde haga falta. Confirma con una placa breve ("Copiado") que no mueve nada alrededor (posición
   absoluta) y lo anuncia a quien usa lector de pantalla (aria-live). Si el navegador no tiene Clipboard API (http sin
   TLS, muy viejo), cae a `mailto:` como alternativa: nunca queda un botón que no hace nada.

   text-left siempre, sin importar el className que mande quien lo use: a diferencia de un <a>, el estilo de base de
   los navegadores centra el texto de un <button> (visible acá porque el "swap" de abajo mide lo que ocupa el correo
   completo, más largo que la palabra que se ve por encima, y ese texto quedaba centrado en ese ancho en vez de
   pegado al ícono).

   Nada de aria-label acá: un aria-label reemplaza TODO el nombre accesible, y si no repite el texto visible
   (el correo, o en el pie "Correo electrónico") incumple "el nombre accesible debe contener el texto visible"
   (WCAG 2.5.3, el control por voz dice lo que lee en pantalla). En cambio, un <span> con sr-only se SUMA al
   contenido: el texto visible queda adentro del nombre accesible sin tener que repetirlo a mano. */
export default function CopiarEmail({ email, children, className }: { email: string; children: ReactNode; className?: string }) {
  const { ui } = useSite();
  const [copiado, setCopiado] = useState(false);
  const volverRef = useRef<ReturnType<typeof setTimeout>>();

  const alHacerClic = async () => {
    try {
      if (!navigator.clipboard) throw new Error("sin Clipboard API");
      await navigator.clipboard.writeText(email);
      setCopiado(true);
      clearTimeout(volverRef.current);
      volverRef.current = setTimeout(() => setCopiado(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <span className="relative inline-block">
      <button type="button" onClick={alHacerClic} className={`text-left ${className ?? ""}`}>
        <span className="sr-only">{ui.copiarCorreo}</span>
        {children}
      </button>
      <span aria-hidden="true" className={`copiado-aviso${copiado ? " is-on" : ""}`}>
        {ui.copiado}
      </span>
      <span role="status" aria-live="polite" className="sr-only">
        {copiado ? ui.correoCopiado : ""}
      </span>
    </span>
  );
}
