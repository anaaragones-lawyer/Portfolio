"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Eye, X } from "lucide-react";
import { useSite } from "./LanguageProvider";
import Error404 from "./Error404";
import { withBasePath } from "@/lib/basePath";
import type { Certificacion } from "@/content/site";

type Estado = "cargando" | "ok" | "faltante";

/* Botón «Ver certificado» de cada certificación: abre una vista previa en una ventana, sin salir de la página, con
   el mismo marco que la del CV (placa de doble marco, rombos burdeos, paspartú de pergamino). Imágenes con <img> y
   PDF con <iframe>, según la extensión del archivo.

   Si el archivo todavía no está en /public/Certificaciones, la ventana muestra el error 404 de la marca (Error404.tsx)
   en lugar de una imagen rota; al subir el archivo con el nombre de content/site.ts, se ve sin tocar nada más. Se
   comprueba con un HEAD al abrir (y con onError en la imagen). Si el HEAD falla por la red, se intenta mostrar igual.

   Usa <dialog>.showModal() (foco, Esc y resto de la página inerte por el navegador) y va en un portal sobre <body>,
   igual que CurriculumVitae.tsx. */
export default function CertificadoPreview({ cert, className }: { cert: Certificacion; className?: string }) {
  const { ui, nombre, cv } = useSite();
  const [montado, setMontado] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [estado, setEstado] = useState<Estado>("cargando");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tituloId = useId();

  const url = withBasePath(encodeURI(cert.archivo));
  const esPdf = /\.pdf$/i.test(cert.archivo);

  const abrir = () => {
    setMontado(true);
    setAbierto(true);
  };
  const cerrar = useCallback(() => setAbierto(false), []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
    if (!abierto) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto, montado]);

  /* ¿Existe el archivo? Se pregunta recién al abrir, no al cargar la página */
  useEffect(() => {
    if (!abierto) return;
    let vigente = true;
    setEstado("cargando");
    fetch(url, { method: "HEAD" })
      .then((r) => vigente && setEstado(r.ok ? "ok" : "faltante"))
      .catch(() => vigente && setEstado("ok"));
    return () => {
      vigente = false;
    };
  }, [abierto, url]);

  const dialogo = (
    <dialog
      ref={dialogRef}
      className="cv-dialog cv-dialog--auto"
      aria-labelledby={tituloId}
      onClose={cerrar}
      onClick={(e) => e.target === e.currentTarget && cerrar()}
    >
      <div className="plate relative flex min-h-0 flex-col">
        {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"].map((pos) => (
          <span key={pos} aria-hidden="true" className={`absolute ${pos} h-[9px] w-[9px] rotate-45 bg-burgundy`} />
        ))}

        <header className="flex shrink-0 items-center gap-x-6 gap-y-4 border-b-4 border-double border-navy/30 px-5 py-5 md:px-8">
          <div className="min-w-0 flex-1">
            <p className="eyebrow">
              {ui.certificadoDe} · {nombre}
            </p>
            <h2 id={tituloId} className="display mt-1 text-2xl md:text-3xl">
              {cert.nombre}
            </h2>
            <p className="mt-1 text-sm text-ink-muted">{cert.emisor}</p>
          </div>
          <button
            type="button"
            onClick={cerrar}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-navy/40 text-navy transition-colors duration-[220ms] can-hover:hover:bg-navy can-hover:hover:text-ivory"
          >
            <X size={18} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only">{cv.cerrar}</span>
          </button>
        </header>

        {/* Paspartú: el documento se ve montado sobre pergamino, como una pieza enmarcada */}
        <div className="min-h-0 flex-1 overflow-auto bg-parchment p-3 md:p-5">
          {estado === "faltante" ? (
            <div className="border border-dashed border-navy/30 bg-paper">
              <Error404 rotulo={ui.error404} titulo={ui.certNoDisponible} texto={ui.certNoDisponibleTexto}>
                <button type="button" onClick={cerrar} className="btn btn-ghost">
                  {cv.cerrar}
                </button>
              </Error404>
            </div>
          ) : estado === "cargando" ? (
            <p role="status" className="grid min-h-48 place-items-center text-ink-muted">
              {ui.cargando}
            </p>
          ) : esPdf ? (
            <iframe
              src={`${url}#view=FitH`}
              title={`${cert.nombre} — ${nombre}`}
              className="block h-[70dvh] w-full border border-navy/30 bg-white"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={url}
              alt={`${cert.nombre} — ${cert.emisor}`}
              onError={() => setEstado("faltante")}
              className="mx-auto block h-auto max-w-full border border-navy/30 bg-white shadow-[0_14px_28px_-18px_rgb(var(--c-navy)/0.55)]"
            />
          )}
        </div>
      </div>
    </dialog>
  );

  return (
    <>
      <button type="button" onClick={abrir} aria-haspopup="dialog" className={className}>
        <Eye size={16} strokeWidth={1.6} aria-hidden="true" />
        {ui.verCertificado}
        <span className="sr-only"> — {cert.nombre}</span>
      </button>
      {montado && createPortal(dialogo, document.body)}
    </>
  );
}
