
import React from 'react';
import { AppLanguage, TranslationStrings } from '../types';
import { SUPPORTED_LANGUAGES } from '../constants';

interface HeaderProps {
  uiLang: AppLanguage;
  onLangChange: (lang: AppLanguage) => void;
  onHomeClick: () => void;
  t: TranslationStrings;
}

const Header: React.FC<HeaderProps> = ({ uiLang, onLangChange, onHomeClick, t }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <button 
          onClick={onHomeClick}
          className="flex items-center space-x-2 group"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold group-hover:scale-105 transition-transform text-xs">
            LLT
          </div>
          <span className="text-lg md:text-xl font-bold text-slate-800 tracking-tight hidden sm:block">
            {t.appName}
          </span>
          <span className="text-xl font-bold text-slate-800 tracking-tight block sm:hidden">
            LLT
          </span>
        </button>

        <div className="flex items-center space-x-4">
          <div className="relative inline-block text-left">
            <select
              value={uiLang}
              onChange={(e) => onLangChange(e.target.value as AppLanguage)}
              className="appearance-none bg-slate-100 border border-slate-200 rounded-full px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
