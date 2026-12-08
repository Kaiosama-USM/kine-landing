export interface Paso {
  titulo: string;
  texto: string;
}

export const PASOS: Paso[] = [
  { titulo: 'Se conecta a Moodle', texto: 'Un plugin sincroniza cursos, matrículas y material. Los archivos se quedan en Moodle.' },
  { titulo: 'Prepara el contenido', texto: 'La IA propone resúmenes y quizzes. Cada resumen cita la fuente de donde salió.' },
  { titulo: 'El profesor decide', texto: 'Ordena el mapa y edita los quizzes. Los estudiantes no ven los borradores.' },
  { titulo: 'El estudiante avanza', texto: 'Recorre el mapa, practica, pide pistas al tutor y ve su progreso.' },
];
