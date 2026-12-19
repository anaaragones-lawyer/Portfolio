import Fleuron from "./Ornament";

/* Error 404 con la identidad de la página: numeral grande en Cormorant y burdeos, el ornamento de grabado y el texto en
   marfil/azul marino. Es solo presentación (los textos llegan por props, desde site.ui): lo usan la vista previa de un
   certificado que todavía no está cargado (CertificadoPreview.tsx) y la página 404 del sitio (app/not-found.tsx). */
export default function Error404({
  rotulo,
  titulo,
  texto,
  children,
}: {
  rotulo: string;
  titulo: string;
  texto: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-[34rem] flex-col items-center px-6 py-10 text-center md:py-14">
      <p className="eyebrow">{rotulo}</p>
      <p
        aria-hidden="true"
        className="display mt-2 select-none text-[7rem] leading-none text-burgundy lining-nums sm:text-[9rem]"
      >
        404
      </p>
      <Fleuron className="mt-4 h-4 w-40 text-burgundy" />
      <h3 className="display mt-6 text-3xl md:text-4xl">{titulo}</h3>
      <p className="mt-3 max-w-[40ch] text-ink-soft">{texto}</p>
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}
