// Única ruta que se ejecuta en el servidor. Entrega la solicitud de demo a la API de Correo de
// Coworkers.cl, firmada igual que el formulario de coworkers.cl, y llega a hola@coworkers.cl.
// Variables en `.env.example`: se leen al ejecutar, así los secretos no quedan en el build.
import type { APIContext } from 'astro';
import { createHmac } from 'node:crypto';
import { SITIO } from '../../data/sitio';

export const prerender = false;

const API = 'https://central.coworkers.cl/correo/entrada/contacto';
const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
/** Un bot rellena y envía al instante. */
const MIN_SEGUNDOS = 3;
const VENTANA_MS = 60_000;
const TOPE_VENTANA = 5;

// En memoria: frena el ruido repetido, no un ataque distribuido.
const vistos = new Map<string, number[]>();

function limitado(ip: string): boolean {
  const ahora = Date.now();
  const previos = (vistos.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);
  previos.push(ahora);
  if (vistos.size > 500) vistos.clear();
  vistos.set(ip, previos);
  return previos.length > TOPE_VENTANA;
}

const limpiar = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max).toWellFormed() : '';

const responder = (estado: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status: estado });
const noEnviado = (estado: number) => responder(estado, `No pudimos enviarlo. Escríbenos a ${SITIO.correo}.`);

async function esPersona(secreto: string, token: unknown, ip: string): Promise<boolean> {
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  try {
    const r = await fetch(SITEVERIFY, {
      method: 'POST',
      body: new URLSearchParams({ secret: secreto, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(3_000),
    });
    return ((await r.json()) as { success?: unknown }).success === true;
  } catch (e) {
    console.error('[contacto] no se pudo verificar Turnstile', e);
    return false;
  }
}

export async function POST({ request, clientAddress }: APIContext): Promise<Response> {
  // Detrás del proxy, la última dirección de la lista es la que agregó él.
  const ip = request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() || clientAddress;
  if (limitado(ip)) return responder(429, 'Demasiados envíos seguidos. Intenta en un minuto.');

  const datos = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!datos) return responder(400, 'No pudimos leer el formulario.');

  // Campo trampa: se responde como si hubiera funcionado para que el bot no reintente.
  if (limpiar(datos.empresa_web, 200)) return responder(200);

  const noVerificado = () => responder(400, `No pudimos verificar el envío. Reintenta o escríbenos a ${SITIO.correo}.`);
  if (!((Date.now() - Number(datos.ts || NaN)) / 1000 >= MIN_SEGUNDOS)) return noVerificado();

  const nombre = limpiar(datos.nombre, 120);
  const correo = limpiar(datos.correo, 200);
  const universidad = limpiar(datos.universidad, 160);
  const telefono = limpiar(datos.telefono, 40);
  const comentario = limpiar(datos.mensaje, 1700);

  if (nombre.length < 2) return responder(400, 'Falta tu nombre.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) return responder(400, 'Ese correo no se ve bien escrito.');
  if (universidad.length < 2) return responder(400, 'Falta tu universidad.');
  if (telefono.replace(/\D/g, '').length < 8) return responder(400, 'Revisa el teléfono: faltan dígitos.');

  const { CONTACTO_SECRETO, TURNSTILE_SECRETO, CONTACTO_URL } = process.env;
  if (!CONTACTO_SECRETO || !TURNSTILE_SECRETO) {
    console.error('[contacto] falta CONTACTO_SECRETO o TURNSTILE_SECRETO');
    return noEnviado(503);
  }
  if (!(await esPersona(TURNSTILE_SECRETO, datos['cf-turnstile-response'], ip))) return noVerificado();

  // La API no tiene campo de universidad: va al principio del mensaje.
  const mensaje = [`Solicitud de demo de Kiñe. Universidad: ${universidad}.`, comentario].filter(Boolean).join(' ');
  const cuerpo = JSON.stringify({ nombre, telefono, correo, mensaje, ip });
  const momento = String(Math.floor(Date.now() / 1000));

  try {
    const r = await fetch(CONTACTO_URL || API, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-momento': momento,
        'x-firma': createHmac('sha256', CONTACTO_SECRETO).update(`${momento}.${cuerpo}`).digest('hex'),
      },
      body: cuerpo,
      redirect: 'manual',
      signal: AbortSignal.timeout(8_000),
    });
    if (r.status === 429) return responder(429, 'Demasiados envíos seguidos. Intenta más tarde.');
    // La API responde 200 sin cuerpo: un 200 en HTML es una página intermedia, no una entrega.
    if (r.status !== 200 || r.headers.get('content-type')?.includes('text/html')) {
      console.error('[contacto] la API respondió', r.status);
      return noEnviado(502);
    }
  } catch (e) {
    console.error('[contacto] fallo de red', e);
    return noEnviado(502);
  }

  return responder(200);
}
