
export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export enum ActivityLevel {
  SEDENTARY = 'sedentary',
  LIGHT = 'light',
  MODERATE = 'moderate',
  ACTIVE = 'active',
  VERY_ACTIVE = 'veryActive',
}

export enum Goal {
  CUT = 'cut',
  MAINTAIN = 'maintain',
  BULK = 'bulk',
}

export interface UserData {
  weight: number;
  height: number;
  age: number;
  gender: Gender;
  activityLevel: ActivityLevel;
  goal: Goal;
}

export interface CalorieData {
  maintenance: number;
  bulk: number;
  cut: number;
  target: number;
}

export interface MealPlan {
  breakfast: string;
  lunch: string;
  dinner: string;
  snacks: string;
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: string[];
}

export interface Suggestions {
  mealPlan: MealPlan;
  workoutPlan: WorkoutDay[];
  generalTips: string[];
}
