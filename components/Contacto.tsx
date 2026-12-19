"use client";

import Image from "next/image";
import { useSite } from "./LanguageProvider";
import Fleuron from "./Ornament";
import Seal from "./Seal";
import { FileText } from "lucide-react";
import CopiarEmail from "./CopiarEmail";
import CurriculumVitae from "./CurriculumVitae";
import Rich, { esPendiente } from "./Rich";
import { reveal } from "@/lib/util";
import { gmailUrl } from "@/lib/gmail";
import linkedinLogo from "@/public/logos/linkedin.png";
import gmailLogo from "@/public/logos/gmail.png";

/* Título VI. Sección oscura (azul marino con rayado de grabado) para cerrar el recorrido: es, a propósito, el único
   lugar del portfolio con botones que llevan afuera (Gmail y LinkedIn), más «Ver CV», que abre una ventana; el resto de la página nunca saca al
   visitante del sitio. El correo también se puede copiar con un clic (CopiarEmail.tsx), para quien lo vea desde un
   dispositivo sin un cliente de correo configurado. Sin formulario: no se recibe ni se guarda ningún dato, así que
   no hay nada que consentir ni que borrar. */
export default function Contacto({ numeral }: { numeral: string }) {
  const { contacto: c, cv, ui } = useSite();
  const emailListo = !esPendiente(c.email);
  /* Mismo mensaje redactado que el correo del pie (asunto y cuerpo), para que escribir sea rápido desde cualquier botón */
  const gmail = gmailUrl(c.email, ui.correoAsunto, ui.correoCuerpo);

  const filas: { clave: string; rotulo: string; valor: React.ReactNode }[] = [
    {
      clave: "email",
      rotulo: c.rotulos.email,
      valor: emailListo ? (
        <CopiarEmail
          email={c.email}
          className="break-all text-left underline decoration-ivory/40 underline-offset-4 transition-colors can-hover:hover:decoration-ivory"
        >
          {c.email}
        </CopiarEmail>
      ) : (
        <Rich texto={c.email} />
      ),
    },
    { clave: "ubicacion", rotulo: c.rotulos.ubicacion, valor: <Rich texto={c.ubicacion} /> },
    { clave: "disponibilidad", rotulo: c.rotulos.disponibilidad, valor: <Rich texto={c.disponibilidad} /> },
  ];
  if (c.telefono) {
    filas.splice(2, 0, {
      clave: "telefono",
      rotulo: c.rotulos.telefono,
      valor: (
        <a
          href={`tel:${c.telefono.replace(/[^+\d]/g, "")}`}
          className="-my-2 inline-block py-2 underline decoration-ivory/40 underline-offset-4"
        >
          {c.telefono}
        </a>
      ),
    });
  }

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="on-dark engraved bg-navy text-ivory">
      <div className="mx-auto max-w-[1120px] px-6 py-16 md:px-12 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-16">
          <header {...reveal()}>
            <p className="eyebrow">Título {numeral}</p>
            <h2 id="contacto-titulo" className="display mt-3 text-3xl md:text-5xl">
              {c.titulo}
            </h2>
            <Fleuron className="mt-6 h-4 w-40 text-ivory/80" />
            <p className="mt-6 max-w-[40ch] font-display text-2xl font-medium italic text-ivory/90">{c.lema}</p>
            {/* Sello grabado, solo decorativo, para cerrar la columna vacía en pantallas anchas */}
            <Seal id="sello-contacto" statico className="mt-16 hidden h-44 w-44 text-ivory/25 lg:block" />
          </header>

          <div {...reveal(1)} className="plate p-6 md:p-8">
            <dl className="divide-y divide-ivory/20">
              {filas.map((f) => (
                <div key={f.clave} className="py-4 first:pt-0">
                  <dt className="eyebrow">{f.rotulo}</dt>
                  <dd className="mt-1 text-ivory">{f.valor}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {/* Lo primero que busca quien recluta es el CV: va arriba, a todo el ancho y con el botón de acción
                 principal. Abre la misma ventana de vista previa que el pie (sin salir de la página). */}
              <CurriculumVitae className="btn btn-primary btn-app sm:col-span-2">
                <FileText size={22} strokeWidth={1.6} aria-hidden="true" />
                <span>{cv.ver}</span>
                <span aria-hidden="true" />
              </CurriculumVitae>
              {emailListo ? (
                <a href={gmail} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-app">
                  <Image src={gmailLogo} alt="" width={24} height={24} />
                  <span>Gmail</span>
                  <span aria-hidden="true" />
                  <span className="sr-only">{ui.nuevaPestanaCorreo}</span>
                </a>
              ) : (
                <span role="link" aria-disabled="true" className="btn btn-ghost btn-app">
                  <Image src={gmailLogo} alt="" width={24} height={24} />
                  <span>Gmail</span>
                  <span aria-hidden="true" />
                </span>
              )}
              <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-app">
                <Image src={linkedinLogo} alt="" width={24} height={24} />
                <span>LinkedIn</span>
                <span aria-hidden="true" />
                <span className="sr-only">{ui.nuevaPestana}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
