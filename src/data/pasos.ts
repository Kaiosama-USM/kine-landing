export interface Paso {
  titulo: string;
  texto: string;
}

export const PASOS: Paso[] = [
  { titulo: 'Se conecta a Moodle', texto: 'Un plugin sincroniza asignaturas, matrículas y material. Los originales siguen en Moodle y Kiñe guarda una copia de su texto.' },
  { titulo: 'Prepara el contenido', texto: 'La IA propone resúmenes y quizzes. Cada resumen cita la fuente de donde salió.' },
  { titulo: 'El profesor decide', texto: 'Ordena y publica el mapa. Puede corregir los resúmenes y quizzes de la IA cuando quiera.' },
  { titulo: 'El estudiante avanza', texto: 'Recorre el mapa, practica, pide pistas al tutor y ve su progreso.' },
];
