import { SITIO } from '@/data/sitio';

// El sitio es estático: el formulario arma un correo en vez de enviar datos a un servidor.
export function iniciarContacto() {
  document.querySelectorAll<HTMLFormElement>('[data-contacto]').forEach((formulario) =>
    formulario.addEventListener('submit', (e) => {
      e.preventDefault();
      const datos = new FormData(formulario);
      const asunto = `Demo de Kiñe para ${datos.get('universidad')}`;
      const cuerpo = `Hola, soy ${datos.get('nombre')} (${datos.get('correo')}), de ${datos.get('universidad')}. Quiero ver una demostración de Kiñe.`;
      location.href = `mailto:${SITIO.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    }),
  );
}
