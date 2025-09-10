import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-light-bg py-4 shadow-lg shadow-black/25 border-b border-gray-700/50">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
          FitPlan IA
        </h1>
      </div>
    </header>
  );
};

export default Header;