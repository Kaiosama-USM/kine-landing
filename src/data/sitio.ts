export const SITIO = {
  correo: 'hola@coworkers.cl',
  web: 'https://coworkers.cl',
  claveTema: 'kine-tema',
  clavePresentacion: 'kine-presentacion',
  rutaDemo: '/contacto',
};

export interface Enlace {
  texto: string;
  href: string;
}

const paraQuien: Enlace = { texto: 'Para quién', href: '/#para-quien' };
const comoSeConecta: Enlace = { texto: 'Cómo se conecta', href: '/#como-se-conecta' };
const garantias: Enlace = { texto: 'Garantías', href: '/#garantias' };

export const NAVEGACION: Enlace[] = [
  paraQuien,
  comoSeConecta,
  garantias,
  { texto: 'Preguntas', href: '/#preguntas' },
];

export const PIE: { titulo: string; enlaces: Enlace[] }[] = [
  { titulo: 'Plataforma', enlaces: [paraQuien, comoSeConecta, garantias] },
  {
    titulo: 'Ayuda',
    enlaces: [
      { texto: 'Preguntas frecuentes', href: '/#preguntas' },
      { texto: 'Agendar demo', href: SITIO.rutaDemo },
    ],
  },
  {
    titulo: 'Legal',
    enlaces: [
      { texto: 'Términos y condiciones', href: '/legal/terminos' },
      { texto: 'Privacidad', href: '/legal/privacidad' },
      { texto: 'Propiedad intelectual', href: '/legal/propiedad-intelectual' },
    ],
  },
  {
    titulo: 'Contacto',
    enlaces: [
      { texto: SITIO.correo, href: `mailto:${SITIO.correo}` },
      { texto: 'coworkers.cl', href: SITIO.web },
    ],
  },
];
