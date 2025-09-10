import React, { useState, useCallback } from 'react';
import { UserData, CalorieData, Suggestions, Goal } from './types';
import UserInputForm from './components/UserInputForm';
import ResultsDisplay from './components/ResultsDisplay';
import Header from './components/Header';
import Footer from './components/Footer';
import Loader from './components/Loader';
import { getFitnessSuggestions } from './services/geminiService';

const App: React.FC = () => {
  const [calorieData, setCalorieData] = useState<CalorieData | null>(null);
  const [suggestions, setSuggestions] = useState<Suggestions | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const calculateCalories = useCallback((data: UserData): CalorieData => {
    const { weight, height, age, gender, activityLevel, goal } = data;
    
    // Mifflin-St Jeor Equation for BMR
    let bmr: number;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // TDEE calculation
    const activityMultipliers: { [key: string]: number } = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9,
    };
    const tdee = bmr * activityMultipliers[activityLevel];

    let targetCalories: number;
    switch (goal) {
      case Goal.BULK:
        targetCalories = tdee + 400;
        break;
      case Goal.CUT:
        targetCalories = tdee - 400;
        break;
      case Goal.MAINTAIN:
      default:
        targetCalories = tdee;
        break;
    }

    return {
      maintenance: Math.round(tdee),
      bulk: Math.round(tdee + 400),
      cut: Math.round(tdee - 400),
      target: Math.round(targetCalories),
    };
  }, []);

  const handleFormSubmit = useCallback(async (data: UserData) => {
    setIsLoading(true);
    setError(null);
    setCalorieData(null);
    setSuggestions(null);

    try {
      const calculatedCalories = calculateCalories(data);
      setCalorieData(calculatedCalories);
      
      const aiSuggestions = await getFitnessSuggestions(data, calculatedCalories);
      setSuggestions(aiSuggestions);

    } catch (err) {
      console.error(err);
      setError('No se pudo generar tu plan de fitness. Por favor, revisa tus datos o inténtalo de nuevo más tarde.');
    } finally {
      setIsLoading(false);
    }
  }, [calculateCalories]);

  return (
    <div className="min-h-screen bg-dark-bg text-light-text flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-medium-text mb-8 text-lg">
            Introduce tus datos para calcular tus necesidades calóricas diarias y recibir un plan de fitness y dieta personalizado y potenciado por IA.
          </p>
          <div className="bg-light-bg p-6 sm:p-8 rounded-xl shadow-2xl shadow-black/20 border border-gray-700/50">
            <UserInputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>

          {isLoading && <Loader />}
          
          {error && (
            <div className="mt-8 text-center bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg" role="alert">
              <p>{error}</p>
            </div>
          )}

          {!isLoading && calorieData && suggestions && (
            <div className="mt-10">
              <ResultsDisplay calories={calorieData} suggestions={suggestions} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;