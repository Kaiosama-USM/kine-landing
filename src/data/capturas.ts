// Pantallas reales de Kiñe en modo claro, con datos de ejemplo. Cada nombre tiene dos
// archivos: la de escritorio (16:9) y, en `movil/`, la de teléfono (9:16).
export const CAPTURAS = {
  'estudiante-mapa': 'Mapa de unidades de una asignatura, con el avance del estudiante',
  'estudiante-unidad': 'Ruta de aprendizaje de una unidad, vista por el estudiante',
  'estudiante-resumen': 'Resumen de un tema con sus fuentes y el mapa de la unidad',
  'estudiante-quiz': 'Quiz de un tema con la rúbrica de la respuesta abierta',
  'estudiante-ranking': 'Ranking de la asignatura con alias',
  'profesor-mapa': 'Editor del mapa del profesor con un borrador abierto',
  'profesor-contenido': 'Material del curso y contenido con IA para el profesor',
  'profesor-gamificacion': 'Gamificación de la asignatura para el profesor',
  'admin-integracion': 'Estado de la integración con Moodle para la universidad',
} as const;

/** Por debajo de este ancho se usan las capturas de teléfono. Coincide con `max-[900px]`. */
export const MEDIA_MOVIL = '(max-width: 899px)';

export type NombreCaptura = keyof typeof CAPTURAS;
