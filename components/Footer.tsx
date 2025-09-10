import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-light-bg py-4 mt-8 border-t border-gray-700/50">
      <div className="container mx-auto px-4 text-center text-medium-text">
        <p>&copy; {new Date().getFullYear()} FitPlan IA. Todos los derechos reservados.</p>
        <p className="text-sm mt-1">Potenciado por IA para ayudarte a alcanzar tus metas de fitness.</p>
      </div>
    </footer>
  );
};

export default Footer;