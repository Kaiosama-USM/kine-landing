// Convierte el avance del scroll en dos variables CSS: --escala y --aparicion.
// El valor pintado persigue al scroll con un poco de inercia, para que no avance a saltos.
import { MEDIA_MOVIL } from '@/data/capturas';

const CONDICION = '(min-height: 560px) and (prefers-reduced-motion: no-preference)';
// Parte del ancho de la pantalla que ocupa la captura central al terminar.
const ANCHO_FINAL = { escritorio: 0.34, movil: 0.42 };

const acotar = (n: number) => Math.min(1, Math.max(0, n));
const suavizar = (n: number) => n * n * n * (n * (n * 6 - 15) + 10);
// Milisegundos que tarda en recorrer cerca de dos tercios de lo que le falta.
const INERCIA = 110;

export function iniciarMosaico() {
  document.querySelectorAll<HTMLElement>('[data-mosaico]').forEach((mosaico) => {
    const marco = mosaico.querySelector<HTMLElement>('[data-mosaico-marco]')!;
    const centro = mosaico.querySelector<HTMLElement>('[data-mosaico-centro]')!;
    const consulta = matchMedia(CONDICION);
    const movil = matchMedia(MEDIA_MOVIL);
    let cuadro = 0;
    let anterior = 0;
    let actual = 0;

    // Sin `ahora` salta directo a la posición del scroll.
    const pintar = (ahora?: number) => {
      cuadro = 0;
      if (!consulta.matches) return;
      const { clientWidth: ancho, clientHeight: alto } = marco;
      const recorrido = mosaico.offsetHeight - alto;
      const objetivo = acotar((parseFloat(getComputedStyle(marco).top) - mosaico.getBoundingClientRect().top) / recorrido);
      const paso = ahora === undefined ? 1 : 1 - Math.exp(-Math.max(0, ahora - anterior) / INERCIA);
      anterior = ahora ?? performance.now();
      actual += (objetivo - actual) * paso;
      if (Math.abs(objetivo - actual) < 0.001) actual = objetivo;
      else cuadro = requestAnimationFrame(pintar);

      // Parte con la captura central a tamaño completo y termina con tres columnas a la vista.
      // Las medidas de la celda las pone el CSS y no cambian con el zoom.
      const { offsetWidth: celdaAncho, offsetHeight: celdaAlto } = centro;
      const inicial = Math.min(1, (ancho - 40) / celdaAncho, (alto - 40) / celdaAlto);
      let final = (ancho * ANCHO_FINAL[movil.matches ? 'movil' : 'escritorio']) / celdaAncho;
      // En teléfono la rejilla termina entera a lo alto: cortada se confunde con la sección siguiente.
      if (movil.matches) final = Math.min(final, (alto - 32) / centro.parentElement!.offsetHeight);
      const zoom = suavizar(acotar(actual / 0.75));

      // Interpolación geométrica: el alejamiento se siente a velocidad pareja.
      mosaico.style.setProperty('--escala', String(inicial * (final / inicial) ** zoom));
      // Las vecinas entran mientras la central se aleja, cuando ya hay espacio para verlas.
      mosaico.style.setProperty('--aparicion', String(acotar((actual - 0.1) / 0.55)));
    };

    const pedir = () => {
      if (cuadro) return;
      anterior = performance.now();
      cuadro = requestAnimationFrame(pintar);
    };

    const saltar = () => {
      cancelAnimationFrame(cuadro);
      pintar();
    };

    const activar = () => {
      mosaico.toggleAttribute('data-activo', consulta.matches);
      saltar();
    };

    consulta.addEventListener('change', activar);
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', saltar);
    activar();
  });
}
