// Envía el formulario a /api/contacto y muestra el resultado sin salir de la página.
import { SITIO } from '@/data/sitio';

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

const TURNSTILE = 'https://challenges.cloudflare.com/turnstile/v0/api.js';

export function iniciarContacto() {
  document.querySelectorAll<HTMLFormElement>('[data-contacto]').forEach((formulario) => {
    const abierto = String(Date.now());
    const campos = formulario.querySelector<HTMLFieldSetElement>('[data-contacto-campos]')!;
    const estado = formulario.querySelector<HTMLElement>('[data-contacto-estado]')!;
    const etiqueta = formulario.querySelector<HTMLElement>('[data-contacto-etiqueta]')!;
    const original = etiqueta.textContent;

    // La verificación antispam se descarga recién cuando alguien va a escribir.
    formulario.addEventListener(
      'focusin',
      () => {
        const script = document.createElement('script');
        script.src = TURNSTILE;
        script.async = true;
        document.head.append(script);
      },
      { once: true },
    );

    const avisar = (mensaje: string, error = false) => {
      estado.hidden = false;
      estado.toggleAttribute('data-error', error);
      estado.textContent = mensaje;
    };

    formulario.addEventListener('submit', async (e) => {
      e.preventDefault();
      // Se leen antes de bloquear los campos: los deshabilitados no se incluyen.
      const datos = { ...Object.fromEntries(new FormData(formulario)), ts: abierto };
      campos.disabled = true;
      estado.hidden = true;
      etiqueta.textContent = 'Enviando…';

      try {
        const r = await fetch(formulario.action, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(datos),
        });
        const cuerpo = (await r.json().catch(() => ({}))) as { error?: string };
        if (r.ok) {
          etiqueta.textContent = 'Enviado';
          avisar('Listo. Recibimos tu solicitud y te contactaremos para coordinar la demo.');
          return;
        }
        avisar(cuerpo.error || `No pudimos enviarlo. Escríbenos a ${SITIO.correo}.`, true);
      } catch {
        avisar(`No pudimos enviarlo. Escríbenos a ${SITIO.correo}.`, true);
      }
      window.turnstile?.reset(); // cada verificación sirve una sola vez
      campos.disabled = false;
      etiqueta.textContent = original;
    });
  });
}
