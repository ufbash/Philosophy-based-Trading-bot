
import React from 'react';

interface CardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, icon, children, className = '' }) => {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden h-full flex flex-col ${className}`}>
      <div className="p-4 border-b border-slate-700 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-100 flex items-center">
          {icon && <span className="mr-3">{icon}</span>}
          {title}
        </h2>
      </div>
      <div className="p-4 flex-grow overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

export default Card;
