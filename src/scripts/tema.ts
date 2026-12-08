import { SITIO } from '@/data/sitio';

type Tema = 'light' | 'dark';

const raiz = document.documentElement;
const DURACION = 550;

/** Pinta la barra del navegador móvil con el color de fondo del tema. */
function pintarBarra() {
  const color = getComputedStyle(raiz).getPropertyValue('--fondo').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
}

function aplicar(tema: Tema) {
  raiz.dataset.theme = tema;
  pintarBarra();
  try {
    localStorage.setItem(SITIO.claveTema, tema);
  } catch {
    // Sin almacenamiento disponible el tema dura lo que dure la visita.
  }
}

/** El tema nuevo se descubre en un círculo que crece desde el botón. */
function cambiarDesde(boton: Element) {
  const tema: Tema = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || sinMovimiento) {
    aplicar(tema);
    return;
  }

  const caja = boton.getBoundingClientRect();
  const x = caja.left + caja.width / 2;
  const y = caja.top + caja.height / 2;
  const radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  const transicion = document.startViewTransition(() => aplicar(tema));
  transicion.ready
    .then(() => {
      raiz.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radio}px at ${x}px ${y}px)`] },
        { duration: DURACION, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => {
      // El navegador puede saltarse la animación; el tema ya quedó aplicado.
    });
}

export function iniciarTema() {
  pintarBarra();
  document
    .querySelectorAll('[data-boton-tema]')
    .forEach((boton) => boton.addEventListener('click', () => cambiarDesde(boton)));
}
