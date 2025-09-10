import { GoogleGenAI, Type } from "@google/genai";
import type { UserData, CalorieData, Suggestions } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        mealPlan: {
            type: Type.OBJECT,
            description: "Un plan de comidas de ejemplo para un día.",
            properties: {
                breakfast: { type: Type.STRING, description: "Descripción y calorías estimadas para el desayuno." },
                lunch: { type: Type.STRING, description: "Descripción y calorías estimadas para el almuerzo." },
                dinner: { type: Type.STRING, description: "Descripción y calorías estimadas para la cena." },
                snacks: { type: Type.STRING, description: "Descripción y calorías estimadas para los snacks." },
            },
            required: ['breakfast', 'lunch', 'dinner', 'snacks'],
        },
        workoutPlan: {
            type: Type.ARRAY,
            description: "Un plan de entrenamiento de 3 días a la semana.",
            items: {
                type: Type.OBJECT,
                properties: {
                    day: { type: Type.STRING, description: "p. ej., 'Día 1'" },
                    focus: { type: Type.STRING, description: "p. ej., 'Fuerza de Cuerpo Completo' o 'Día de Empuje'" },
                    exercises: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING,
                            description: "Un ejercicio con series y repeticiones, p. ej., 'Sentadillas: 3 series de 8-12 repeticiones'"
                        }
                    }
                },
                required: ['day', 'focus', 'exercises'],
            }
        },
        generalTips: {
            type: Type.ARRAY,
            description: "Un array de 3 a 5 consejos prácticos sobre fitness y nutrición.",
            items: { type: Type.STRING }
        }
    },
    required: ['mealPlan', 'workoutPlan', 'generalTips'],
};


export const getFitnessSuggestions = async (userData: UserData, calorieData: CalorieData): Promise<Suggestions> => {
    
    const prompt = `
        Eres un entrenador de fitness y nutrición de clase mundial. Responde siempre en español.
        Basado en los siguientes datos del usuario:
        - Edad: ${userData.age}
        - Género: ${userData.gender}
        - Altura: ${userData.height} cm
        - Peso: ${userData.weight} kg
        - Nivel de Actividad: ${userData.activityLevel}
        - Objetivo a 3 Meses: ${userData.goal}
        - Calorías Diarias Objetivo: ${calorieData.target} kcal

        Por favor, genera un plan de fitness y dieta personalizado.
        Proporciona una respuesta en formato JSON de acuerdo con el esquema proporcionado.

        - Para el 'mealPlan', crea un plan de comidas de ejemplo para un día (Desayuno, Almuerzo, Cena y Snacks) donde el total de calorías sea aproximadamente ${calorieData.target} kcal.
        - Para el 'workoutPlan', crea un plan de entrenamiento para principiantes de 3 días a la semana, adaptado al objetivo del usuario de "${userData.goal}". Para cada día, enumera 5-6 ejercicios con series y repeticiones sugeridas.
        - Para los 'generalTips', proporciona un array de 3 a 5 consejos concisos y prácticos para ayudar al usuario a alcanzar su objetivo.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });

        const jsonText = response.text.trim();
        const suggestions = JSON.parse(jsonText) as Suggestions;
        
        return suggestions;

    } catch (error) {
        console.error("Error fetching suggestions from Gemini API:", error);
        throw new Error("Failed to generate AI suggestions.");
    }
};