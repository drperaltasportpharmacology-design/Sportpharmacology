import { ActivityLevel, Goal, Gender } from './types';

export const GENDERS = [
  { value: Gender.MALE, label: 'Hombre' },
  { value: Gender.FEMALE, label: 'Mujer' },
];

export const ACTIVITY_LEVELS = [
  { value: ActivityLevel.SEDENTARY, label: 'Sedentario (poco o ningún ejercicio)' },
  { value: ActivityLevel.LIGHT, label: 'Ligeramente Activo (ejercicio ligero/deportes 1-3 días/semana)' },
  { value: ActivityLevel.MODERATE, label: 'Moderadamente Activo (ejercicio moderado/deportes 3-5 días/semana)' },
  { value: ActivityLevel.ACTIVE, label: 'Activo (ejercicio intenso/deportes 6-7 días a la semana)' },
  { value: ActivityLevel.VERY_ACTIVE, label: 'Muy Activo (ejercicio muy intenso/deportes y trabajo físico)' },
];

export const GOALS = [
  { value: Goal.CUT, label: 'Definición (Quemar Grasa)' },
  { value: Goal.MAINTAIN, label: 'Mantener Peso' },
  { value: Goal.BULK, label: 'Volumen (Ganar Músculo)' },
];