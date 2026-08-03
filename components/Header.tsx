
import React from 'react';
import { RobotIcon } from './icons/RobotIcon';
import { PowerIcon } from './icons/PowerIcon';

interface HeaderProps {
    isBotActive: boolean;
    onToggleBot: () => void;
}

const Header: React.FC<HeaderProps> = ({ isBotActive, onToggleBot }) => {
  return (
    <header className="flex flex-col md:flex-row items-center justify-between pb-4 border-b border-slate-700">
      <div className="flex items-center mb-4 md:mb-0">
        <RobotIcon className="w-10 h-10 text-cyan-400 mr-4" />
        <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-100">Gemini Crypto Trading Bot</h1>
            <p className="text-sm text-slate-400">AI-Powered Signal Analysis & Execution</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <span className={`text-sm font-medium ${isBotActive ? 'text-green-400' : 'text-red-400'}`}>
            {isBotActive ? 'BOT ACTIVE' : 'BOT INACTIVE'}
        </span>
        <button 
            onClick={onToggleBot}
            className={`relative inline-flex items-center h-8 w-16 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 ${isBotActive ? 'bg-green-500' : 'bg-slate-700'}`}
        >
            <span className={`inline-block h-6 w-6 transform bg-white rounded-full transition-transform duration-300 ${isBotActive ? 'translate-x-9' : 'translate-x-1'}`}>
                {isBotActive && <PowerIcon className="w-4 h-4 text-green-600 m-1"/>}
            </span>
        </button>
      </div>
    </header>
  );
};

export default Header;
