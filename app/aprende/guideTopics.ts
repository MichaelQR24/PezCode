/** Temas con los que se navega la biblioteca; el orden es el de los botones. */
export const GUIDE_TOPICS = ['Primeros pasos', 'Peces y gambas', 'Plantas y algas', 'Salud', 'Cría'] as const;
export type GuideTopic = (typeof GUIDE_TOPICS)[number];
export type GuideLevel = 'Principiante' | 'Intermedio' | 'Avanzado';
