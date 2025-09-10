import React, { useState } from 'react';
import { UserData, Gender, ActivityLevel, Goal } from '../types';
import { GENDERS, ACTIVITY_LEVELS, GOALS } from '../constants';

interface UserInputFormProps {
  onSubmit: (data: UserData) => void;
  isLoading: boolean;
}

const InputField: React.FC<{ label: string; id: string; type: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string; unit?: string }> = ({ label, id, type, value, onChange, placeholder, unit }) => (
    <div className="flex flex-col">
        <label htmlFor={id} className="mb-2 font-semibold text-medium-text">{label}</label>
        <div className="relative">
            <input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required
                className="w-full bg-dark-bg border border-gray-600 rounded-md py-2 px-3 text-light-text focus:outline-none focus:ring-2 focus:ring-brand-secondary transition-all"
            />
            {unit && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-medium-text">{unit}</span>}
        </div>
    </div>
);


const UserInputForm: React.FC<UserInputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserData>({
    weight: 70,
    height: 175,
    age: 30,
    gender: Gender.MALE,
    activityLevel: ActivityLevel.MODERATE,
    goal: Goal.MAINTAIN,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'weight' || name === 'height' || name === 'age' ? Number(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InputField label="Peso" id="weight" type="number" value={formData.weight} onChange={handleChange} placeholder="ej., 70" unit="kg" />
        <InputField label="Altura" id="height" type="number" value={formData.height} onChange={handleChange} placeholder="ej., 175" unit="cm" />
        <InputField label="Edad" id="age" type="number" value={formData.age} onChange={handleChange} placeholder="ej., 30" unit="años" />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-medium-text">Género</label>
        <div className="flex flex-wrap gap-4">
          {GENDERS.map(({ value, label }) => (
            <label key={value} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                value={value}
                checked={formData.gender === value}
                onChange={handleChange}
                className="form-radio h-5 w-5 text-brand-primary bg-gray-700 border-gray-600 focus:ring-brand-secondary"
              />
              <span className="text-light-text">{label}</span>
            </label>
          ))}
        </div>
      </div>
      
      <div>
        <label htmlFor="activityLevel" className="mb-2 block font-semibold text-medium-text">Nivel de Actividad</label>
        <select
          id="activityLevel"
          name="activityLevel"
          value={formData.activityLevel}
          onChange={handleChange}
          required
          className="w-full bg-dark-bg border border-gray-600 rounded-md py-2 px-3 text-light-text focus:outline-none focus:ring-2 focus:ring-brand-secondary transition-all"
        >
          {ACTIVITY_LEVELS.map(level => <option key={level.value} value={level.value}>{level.label}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="goal" className="mb-2 block font-semibold text-medium-text">Objetivo a 3 Meses</label>
        <select
          id="goal"
          name="goal"
          value={formData.goal}
          onChange={handleChange}
          required
          className="w-full bg-dark-bg border border-gray-600 rounded-md py-2 px-3 text-light-text focus:outline-none focus:ring-2 focus:ring-brand-secondary transition-all"
        >
          {GOALS.map(goal => <option key={goal.value} value={goal.value}>{goal.label}</option>)}
        </select>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 px-4 font-bold text-lg text-dark-bg bg-gradient-to-r from-brand-primary to-brand-secondary rounded-lg hover:opacity-90 transition-opacity duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? 'Generando Tu Plan...' : 'Generar Plan'}
      </button>
    </form>
  );
};

export default UserInputForm;