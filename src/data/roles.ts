import type { NombreCaptura } from './capturas';

interface Rol {
  id: string;
  nombre: string;
  captura: NombreCaptura;
  titulo: string;
  puntos: string[];
}

export const ROLES: Rol[] = [
  {
    id: 'estudiante',
    nombre: 'Estudiante',
    captura: 'estudiante-unidad',
    titulo: 'Sabe qué estudiar ahora',
    puntos: ['Mapa de unidades y temas', 'Resúmenes con la fuente citada', 'Tutor que da pistas', 'Quizzes con comentarios'],
  },
  {
    id: 'profesor',
    nombre: 'Profesor',
    captura: 'profesor-mapa',
    titulo: 'Mantiene el control del curso',
    puntos: ['Editor del mapa con borradores', 'Editor de quizzes', 'Corrección de respuestas abiertas', 'Informes de participación'],
  },
  {
    id: 'administrador',
    nombre: 'Universidad',
    captura: 'admin-integracion',
    titulo: 'Ve que todo esté conectado',
    puntos: ['Estado de la integración con Moodle', 'Asignaturas y programas', 'Valores de gamificación', 'Nombre y logotipo propios'],
  },
];
