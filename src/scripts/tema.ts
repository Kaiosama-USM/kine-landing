import { SITIO } from '@/data/sitio';

export function iniciarTema() {
  document.querySelectorAll('[data-boton-tema]').forEach((boton) =>
    boton.addEventListener('click', () => {
      const raiz = document.documentElement;
      const tema = raiz.dataset.theme === 'light' ? 'dark' : 'light';
      raiz.dataset.theme = tema;
      try {
        localStorage.setItem(SITIO.claveTema, tema);
      } catch {
        // Sin almacenamiento disponible el tema dura lo que dure la visita.
      }
    }),
  );
}
