export type ColorTarjeta =
  | 'lila' | 'menta' | 'ambar' | 'celeste'
  | 'lila-suave' | 'menta-suave' | 'ambar-suave' | 'celeste-suave';

interface DatosTarjeta {
  color: ColorTarjeta;
  muestra: string;
  titulo: string;
  texto: string;
}

export const PASOS: DatosTarjeta[] = [
  { color: 'lila', muestra: 'Moodle', titulo: 'Se conecta a Moodle', texto: 'Un plugin sincroniza cursos, matrículas y material. Los archivos se quedan en Moodle.' },
  { color: 'menta', muestra: 'Resumen + cita', titulo: 'Prepara el contenido', texto: 'La IA propone resúmenes y quizzes. Cada resumen cita la fuente de donde salió.' },
  { color: 'ambar', muestra: 'Borrador', titulo: 'El profesor decide', texto: 'Ordena el mapa y edita los quizzes. Los estudiantes no ven los borradores.' },
  { color: 'celeste', muestra: 'En curso', titulo: 'El estudiante avanza', texto: 'Recorre el mapa, practica, pide pistas al tutor y ve su progreso.' },
];

export const MOTIVACION: DatosTarjeta[] = [
  { color: 'lila-suave', muestra: '250 XP', titulo: 'Experiencia y niveles', texto: 'Cada avance suma puntos y se ve dentro del curso.' },
  { color: 'ambar-suave', muestra: '3 días', titulo: 'Rachas e insignias', texto: 'Reconocen la constancia al estudiar.' },
  { color: 'celeste-suave', muestra: '2.º lugar', titulo: 'Ranking por asignatura', texto: 'Cada curso tiene el suyo. No se comparan ramos distintos.' },
  { color: 'menta-suave', muestra: '◕‿◕', titulo: 'Mascota', texto: 'Acompaña el estudio. Nada castiga la ausencia.' },
];
