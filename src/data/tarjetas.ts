export type ColorTarjeta =
  | 'lila-suave' | 'menta-suave' | 'ambar-suave' | 'celeste-suave';

interface DatosTarjeta {
  color: ColorTarjeta;
  muestra: string;
  titulo: string;
  texto: string;
}

export const MOTIVACION: DatosTarjeta[] = [
  { color: 'lila-suave', muestra: '250 XP', titulo: 'Experiencia y niveles', texto: 'Cada avance suma puntos y se ve dentro del curso.' },
  { color: 'ambar-suave', muestra: '3 días', titulo: 'Rachas e insignias', texto: 'Reconocen la constancia al estudiar.' },
  { color: 'celeste-suave', muestra: '2.º lugar', titulo: 'Ranking por asignatura', texto: 'Cada curso tiene el suyo. No se comparan ramos distintos.' },
  { color: 'menta-suave', muestra: '◕‿◕', titulo: 'Mascota', texto: 'Acompaña el estudio. Nada castiga la ausencia.' },
];
