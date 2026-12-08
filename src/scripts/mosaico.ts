// Convierte el avance del scroll en dos variables CSS: --escala y --aparicion.
import { MEDIA_MOVIL } from '@/data/capturas';

const CONDICION = '(min-height: 560px) and (prefers-reduced-motion: no-preference)';
// Parte del ancho de la pantalla que ocupa la captura central al terminar.
const ANCHO_FINAL = { escritorio: 0.34, movil: 0.42 };

const acotar = (n: number) => Math.min(1, Math.max(0, n));
const suavizar = (n: number) => n * n * (3 - 2 * n);

export function iniciarMosaico() {
  document.querySelectorAll<HTMLElement>('[data-mosaico]').forEach((mosaico) => {
    const marco = mosaico.querySelector<HTMLElement>('[data-mosaico-marco]')!;
    const centro = mosaico.querySelector<HTMLElement>('[data-mosaico-centro]')!;
    const consulta = matchMedia(CONDICION);
    const movil = matchMedia(MEDIA_MOVIL);
    let pendiente = false;

    const pintar = () => {
      pendiente = false;
      if (!consulta.matches) return;
      const { clientWidth: ancho, clientHeight: alto } = marco;
      const recorrido = mosaico.offsetHeight - alto;
      const avance = acotar((parseFloat(getComputedStyle(marco).top) - mosaico.getBoundingClientRect().top) / recorrido);

      // Parte con la captura central a tamaño completo y termina con tres columnas a la vista.
      // Las medidas de la celda las pone el CSS y no cambian con el zoom.
      const { offsetWidth: celdaAncho, offsetHeight: celdaAlto } = centro;
      const inicial = Math.min(1, (ancho - 40) / celdaAncho, (alto - 40) / celdaAlto);
      let final = (ancho * ANCHO_FINAL[movil.matches ? 'movil' : 'escritorio']) / celdaAncho;
      // En teléfono la rejilla termina entera a lo alto: cortada se confunde con la sección siguiente.
      if (movil.matches) final = Math.min(final, (alto - 32) / centro.parentElement!.offsetHeight);
      const zoom = suavizar(acotar(avance / 0.75));

      mosaico.style.setProperty('--escala', String(inicial + (final - inicial) * zoom));
      mosaico.style.setProperty('--aparicion', String(acotar((avance - 0.04) / 0.3)));
    };

    const pedir = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(pintar);
    };

    const activar = () => {
      mosaico.toggleAttribute('data-activo', consulta.matches);
      pintar();
    };

    consulta.addEventListener('change', activar);
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir);
    activar();
  });
}
