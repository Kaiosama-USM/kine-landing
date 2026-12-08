// Datos de ejemplo de la ventana de la portada. No salen de ningún curso real.
export const ESTADOS = {
  completado: 'Completado',
  curso: 'En curso',
  pendiente: 'Pendiente',
} as const;

export type Estado = keyof typeof ESTADOS;

export const TEMAS: { nombre: string; tipo: string; estado: Estado }[] = [
  { nombre: 'Introducción', tipo: 'Lectura', estado: 'completado' },
  { nombre: 'Variables y tipos', tipo: 'Quiz', estado: 'curso' },
  { nombre: 'Operadores', tipo: 'Lectura', estado: 'pendiente' },
  { nombre: 'Condicionales', tipo: 'Quiz', estado: 'pendiente' },
  { nombre: 'Desafío de la unidad', tipo: 'Evaluación', estado: 'pendiente' },
];

export const CHAT: { propio: boolean; texto: string }[] = [
  { propio: true, texto: '¿Qué tipo tiene el número 3.5?' },
  { propio: false, texto: 'Piensa si tiene parte decimal. ¿Qué tipos viste para eso?' },
  { propio: true, texto: '¡Decimal!' },
  { propio: false, texto: 'Bien. Ahora prueba con el quiz.' },
];
