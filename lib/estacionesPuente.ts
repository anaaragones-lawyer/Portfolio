/* Puente entre el recorrido con scroll (ScrollWorld.tsx) y la navegación con flechas (SectionStepper.tsx), para que
   avanzar con las flechas DENTRO del recorrido vaya estación por estación (nunca se salta ninguna) y solo pase a la
   sección siguiente al llegar al final. Un WeakMap en vez de una propiedad puesta a mano en el DOM: no hace falta
   ensuciar el elemento ni declarar tipos globales, y se limpia sola si el elemento desaparece. */
export type EstacionesAPI = {
  /** Cuántas estaciones tiene el recorrido */
  total: number;
  /** Índice (0 a total-1) de la estación más cerca del centro de la pantalla ahora mismo */
  actual: () => number;
  /** Salta a la estación `indice`, con el mismo scroll suave (o instantáneo, con "reducir movimiento") del motor */
  ir: (indice: number) => void;
};

const registro = new WeakMap<HTMLElement, EstacionesAPI>();

export const registrarEstaciones = (seccion: HTMLElement, api: EstacionesAPI) => registro.set(seccion, api);
export const quitarEstaciones = (seccion: HTMLElement) => registro.delete(seccion);
export const estacionesDe = (seccion: HTMLElement) => registro.get(seccion);
