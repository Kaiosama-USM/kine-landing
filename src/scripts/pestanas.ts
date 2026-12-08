// Pestañas accesibles: clic o flechas. Cada pestaña apunta a su panel con aria-controls.
// El panel inactivo lleva `data-lado`; quien lo dibuja decide cómo ocultarlo.
export function iniciarPestanas() {
  document.querySelectorAll('[data-pestanas]').forEach((lista) => {
    const tabs = [...lista.querySelectorAll<HTMLButtonElement>('[role="tab"]')];

    const elegir = (indice: number) =>
      tabs.forEach((tab, i) => {
        const activo = i === indice;
        tab.setAttribute('aria-selected', String(activo));
        tab.tabIndex = activo ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute('aria-controls')!)!;
        // Los inactivos recuerdan de qué lado quedaron para animar en esa dirección.
        if (activo) delete panel.dataset.lado;
        else panel.dataset.lado = i < indice ? 'antes' : 'despues';
      });

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => elegir(i));
      tab.addEventListener('keydown', (e) => {
        const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!paso) return;
        const destino = (i + paso + tabs.length) % tabs.length;
        elegir(destino);
        tabs[destino]!.focus();
      });
    });
  });
}
