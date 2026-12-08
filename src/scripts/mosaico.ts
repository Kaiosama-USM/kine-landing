// Convierte el avance del scroll en dos variables CSS: --escala y --aparicion.
const ANCHO = 1060;
const ALTO = 596;
const CONDICION = '(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)';

const acotar = (n: number) => Math.min(1, Math.max(0, n));
const suavizar = (n: number) => n * n * (3 - 2 * n);

export function iniciarMosaico() {
  document.querySelectorAll<HTMLElement>('[data-mosaico]').forEach((mosaico) => {
    const marco = mosaico.querySelector<HTMLElement>('[data-mosaico-marco]')!;
    const consulta = matchMedia(CONDICION);
    let pendiente = false;

    const pintar = () => {
      pendiente = false;
      if (!consulta.matches) return;
      const { clientWidth: ancho, clientHeight: alto } = marco;
      const recorrido = mosaico.offsetHeight - alto;
      const avance = acotar((parseFloat(getComputedStyle(marco).top) - mosaico.getBoundingClientRect().top) / recorrido);

      // Parte con la ventana a tamaño completo y termina con tres columnas a la vista.
      const inicial = Math.min(1, (ancho - 40) / ANCHO, (alto - 40) / ALTO);
      const final = (ancho * 0.34) / ANCHO;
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
