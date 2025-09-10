import React from 'react';
import type { CalorieData, Suggestions } from '../types';

interface ResultsDisplayProps {
  calories: CalorieData;
  suggestions: Suggestions;
}

const ResultCard: React.FC<{ title: string; children: React.ReactNode, icon: React.ReactNode }> = ({ title, children, icon }) => (
    <div className="bg-light-bg p-6 rounded-xl shadow-lg shadow-black/20 border border-gray-700/50">
        <div className="flex items-center mb-4">
            <div className="text-brand-primary mr-3">{icon}</div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">{title}</h3>
        </div>
        <div className="text-medium-text space-y-3">{children}</div>
    </div>
);

const CalorieCard: React.FC<{ label: string; value: number; isTarget?: boolean }> = ({ label, value, isTarget }) => (
    <div className={`p-4 rounded-lg text-center ${isTarget ? 'bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 border-2 border-brand-primary' : 'bg-dark-bg border border-gray-700'}`}>
        <p className="text-sm text-medium-text">{label}</p>
        <p className={`font-bold text-2xl ${isTarget ? 'text-brand-primary' : 'text-light-text'}`}>{value} <span className="text-sm font-normal">kcal</span></p>
    </div>
);

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ calories, suggestions }) => {
  return (
    <div className="space-y-8 animate-fade-in">
        <h2 className="text-4xl font-extrabold text-center mb-6">Tu Plan Personalizado</h2>
      
        {/* Calories */}
        <ResultCard title="Objetivos Calóricos Diarios" icon={<CalorieIcon />}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <CalorieCard label="Definición (Bajar)" value={calories.cut} isTarget={calories.target === calories.cut} />
                <CalorieCard label="Mantenimiento" value={calories.maintenance} isTarget={calories.target === calories.maintenance} />
                <CalorieCard label="Volumen (Subir)" value={calories.bulk} isTarget={calories.target === calories.bulk} />
            </div>
            <p className="text-center text-light-text mt-4 text-lg">Tu objetivo para tu meta es <span className="font-bold text-brand-primary">{calories.target} kcal/día</span>.</p>
        </ResultCard>

        {/* Meal Plan */}
        <ResultCard title="Ejemplo de Plan de Comidas" icon={<MealIcon />}>
            <div className="space-y-4">
                <div>
                    <h4 className="font-semibold text-light-text">Desayuno</h4>
                    <p>{suggestions.mealPlan.breakfast}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-light-text">Almuerzo</h4>
                    <p>{suggestions.mealPlan.lunch}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-light-text">Cena</h4>
                    <p>{suggestions.mealPlan.dinner}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-light-text">Snacks</h4>
                    <p>{suggestions.mealPlan.snacks}</p>
                </div>
            </div>
        </ResultCard>

        {/* Workout Plan */}
        <ResultCard title="Plan de Entrenamiento Semanal" icon={<WorkoutIcon />}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {suggestions.workoutPlan.map((day) => (
                    <div key={day.day} className="bg-dark-bg p-4 rounded-lg border border-gray-700">
                        <h4 className="font-bold text-lg text-light-text mb-2">{day.day}: {day.focus}</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            {day.exercises.map((ex, i) => <li key={i}>{ex}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </ResultCard>

        {/* General Tips */}
        <ResultCard title="Consejos Generales" icon={<TipsIcon />}>
            <ul className="list-disc list-inside space-y-2">
                {suggestions.generalTips.map((tip, i) => <li key={i}>{tip}</li>)}
            </ul>
        </ResultCard>

        <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
        }
        `}</style>
    </div>
  );
};


// SVG Icons
const CalorieIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const MealIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>;
const WorkoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>;
const TipsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>;


export default ResultsDisplay;