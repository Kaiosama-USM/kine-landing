import { ESTADOS, type Estado } from '@/data/demo';

// Completar el tema en curso abre el siguiente; al final la demostración vuelve a empezar.
export function iniciarDemo() {
  document.querySelectorAll<HTMLElement>('[data-demo]').forEach((demo) => {
    const botones = [...demo.querySelectorAll<HTMLButtonElement>('button[data-estado]')];
    const conteo = demo.querySelector('[data-conteo]')!;
    const iniciales = botones.map((b) => b.dataset.estado as Estado);

    const poner = (boton: HTMLButtonElement, estado: Estado) => {
      boton.dataset.estado = estado;
      boton.textContent = ESTADOS[estado];
      boton.setAttribute('aria-label', `${boton.dataset.nombre}: ${ESTADOS[estado]}`);
    };

    const contar = () => {
      const hechos = botones.filter((b) => b.dataset.estado === 'completado').length;
      conteo.textContent = `${hechos} de ${botones.length}`;
    };

    botones.forEach((boton, i) =>
      boton.addEventListener('click', () => {
        if (boton.dataset.estado !== 'curso') return;
        poner(boton, 'completado');
        contar();
        const siguiente = botones[i + 1];
        if (siguiente) return poner(siguiente, 'curso');
        setTimeout(() => {
          botones.forEach((b, k) => poner(b, iniciales[k]!));
          contar();
        }, 1600);
      }),
    );
  });
}
