
import React from 'react';
import { TranslationStrings } from '../types';

interface FooterProps {
  t: TranslationStrings;
}

const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="bg-white border-t border-slate-200 py-10 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-slate-400 text-sm mb-4">
          &copy; {new Date().getFullYear()} {t.appName}.
        </p>
        
        <div className="flex flex-col items-center space-y-2">
          <p className="text-slate-500 text-sm font-medium">
            {t.footerText.split(/(Fluently Focused|CreatioInc)/).map((part, i) => {
              if (part === 'Fluently Focused') {
                return (
                  <a 
                    key={i}
                    href="https://fluentlyfocused.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 transition-colors font-semibold"
                  >
                    Fluently Focused
                  </a>
                );
              }
              if (part === 'CreatioInc') {
                return (
                  <a 
                    key={i}
                    href="https://creatioinc.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 transition-colors font-semibold"
                  >
                    CreatioInc
                  </a>
                );
              }
              return part;
            })}
          </p>
          <div className="flex space-x-4 mt-2">
            <a href="https://fluentlyfocused.com" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-slate-500 text-xs transition-colors">fluentlyfocused.com</a>
            <span className="text-slate-200">|</span>
            <a href="https://creatioinc.com" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-slate-500 text-xs transition-colors">creatioinc.com</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
