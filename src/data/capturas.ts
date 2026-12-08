// Pantallas reales de Kiñe en modo claro, con datos de ejemplo. Todas miden 1440 × 810.
export const CAPTURAS = {
  'estudiante-unidad': 'Ruta de aprendizaje de una unidad, vista por el estudiante',
  'estudiante-resumen': 'Resumen de un tema con sus fuentes y el mapa de la unidad',
  'estudiante-quiz': 'Quiz de un tema con la rúbrica de la respuesta abierta',
  'estudiante-ranking': 'Ranking de la asignatura con alias',
  'profesor-mapa': 'Editor del mapa del profesor con un borrador abierto',
  'profesor-contenido': 'Material del curso y contenido con IA para el profesor',
  'profesor-gamificacion': 'Gamificación de la asignatura para el profesor',
  'admin-integracion': 'Estado de la integración con Moodle para la universidad',
} as const;

export type NombreCaptura = keyof typeof CAPTURAS;
