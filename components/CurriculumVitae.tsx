"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Download, FileText, X } from "lucide-react";
import { useSite } from "./LanguageProvider";
import { withBasePath } from "@/lib/basePath";
import Rich from "./Rich";

/* Botón del pie que abre el Curriculum Vitae en una ventana, sin salir de la página (mismo recurso que el portfolio de
   Matías), pero con la identidad de esta página: placa de doble marco sobre marfil, rombos burdeos en las esquinas,
   cabecera en versalitas, el PDF montado sobre un paspartú de pergamino y el botón de descarga burdeos.

   Usa <dialog>.showModal(): el navegador se ocupa del foco (queda encerrado adentro y vuelve al botón al cerrar), de
   Esc y de volver inertes el resto de la página; no hace falta una librería. Va en un portal sobre <body> porque el pie
   es una zona oscura (.on-dark) y esos estilos oscuros pisarían los de la ventana, que es clara.

   La vista previa (el <iframe>) recién se carga al abrirse: un PDF embebido pesa y no es parte de la primera pantalla.
   Algunos navegadores del celular no muestran un PDF embebido; para ellos queda el botón de descarga. */
export default function CurriculumVitae({ className, children }: { className?: string; children: React.ReactNode }) {
  const { cv, nombre, ui } = useSite();
  const [montado, setMontado] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  /* Un id por instancia: el botón existe en el pie y en Contacto, y cada uno tiene su propia ventana */
  const tituloId = useId();
  const conTeclado = useRef(false);

  const abrir = (e: React.MouseEvent) => {
    conTeclado.current = e.detail === 0;
    setMontado(true);
    setAbierto(true);
  };
  const cerrar = useCallback(() => setAbierto(false), []);

  /* Sincroniza el estado con el <dialog> y bloquea el scroll de fondo mientras está abierto */
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (abierto && !d.open) {
      d.showModal();
      /* showModal() enfoca «Descargar PDF», y Safari lo pinta azul como si se navegara con teclado aunque se haya tocado
         con el dedo. Solo con teclado queda ahí: con dedo o mouse el foco va a la ventana. */
      if (!conTeclado.current) d.focus();
    }
    if (!abierto && d.open) d.close();
    if (!abierto) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto, montado]);

  const dialogo = (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      className="cv-dialog"
      aria-labelledby={tituloId}
      /* Esc y el cierre nativo llegan por acá: se avisa al estado para que no quede desfasado */
      onClose={cerrar}
      /* Un clic en el fondo oscuro (el <dialog> sin padding, fuera de la placa) cierra */
      onClick={(e) => e.target === e.currentTarget && cerrar()}
    >
      <div className="cv-plate plate relative flex h-full flex-col">
        {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"].map((pos) => (
          <span key={pos} aria-hidden="true" className={`absolute ${pos} h-[9px] w-[9px] rotate-45 bg-burgundy`} />
        ))}

        <header className="flex flex-wrap items-center gap-x-6 gap-y-4 border-b-4 border-double border-navy/30 px-5 py-5 md:px-8">
          <div className="min-w-0 flex-1 basis-56">
            <p className="eyebrow">{nombre}</p>
            <h2 id={tituloId} className="display mt-1 text-3xl md:text-4xl">
              {cv.titulo}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {cv.archivo && (
              <a href={withBasePath(cv.archivo)} download={cv.nombreDescarga} className="btn btn-primary">
                <Download size={16} strokeWidth={1.6} aria-hidden="true" />
                {cv.descargar}
              </a>
            )}
            <button
              type="button"
              onClick={cerrar}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-navy/40 text-navy transition-colors duration-[220ms] can-hover:hover:bg-navy can-hover:hover:text-ivory"
            >
              <X size={18} strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only">{cv.cerrar}</span>
            </button>
          </div>
        </header>

        {/* Paspartú: el PDF se ve montado sobre pergamino, como un documento enmarcado */}
        <div className="min-h-0 flex-1 bg-parchment p-3 md:p-5">
          {cv.archivo ? (
            abierto && (
              <iframe
                src={`${withBasePath(cv.archivo)}#view=FitH`}
                title={`${cv.titulo} ${ui.de} ${nombre}`}
                className="block h-full w-full border border-navy/30 bg-white shadow-[0_14px_28px_-18px_rgb(var(--c-navy)/0.55)]"
              />
            )
          ) : (
            <div className="grid h-full place-items-center border border-dashed border-navy/30 bg-paper p-6 text-center">
              <p className="text-ink-soft">
                <Rich texto={cv.pendiente} />
              </p>
            </div>
          )}
        </div>

        {cv.archivo && <p className="border-t border-navy/20 px-5 py-3 text-center text-sm text-ink-muted">{cv.sinVista}</p>}
      </div>
    </dialog>
  );

  return (
    <>
      <button type="button" onClick={abrir} aria-haspopup="dialog" className={`text-left ${className ?? ""}`}>
        {children}
      </button>
      {montado && createPortal(dialogo, document.body)}
    </>
  );
}

/* Ícono de documento del botón del pie: círculo lleno (color de acción) con el ícono adentro. No es una app, así que
   no hay logo PNG como en Gmail o LinkedIn. */
export function IconoCV() {
  return (
    <span aria-hidden="true" className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ivory text-navy">
      <FileText size={12} strokeWidth={1.8} />
    </span>
  );
}
