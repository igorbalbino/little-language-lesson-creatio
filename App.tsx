
import React, { useState, useCallback } from 'react';
import { AppLanguage } from './types';
import { TRANSLATIONS, SUPPORTED_LANGUAGES } from './constants';
import LessonView from './components/LessonView';
import ConversationView from './components/ConversationView';
import Header from './components/Header';
import Footer from './components/Footer';

enum View {
  HOME,
  LESSON,
  CONVERSATION,
}

const App: React.FC = () => {
  const [uiLang, setUiLang] = useState<AppLanguage>('pt-BR');
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  const t = TRANSLATIONS[uiLang];

  const renderHome = () => (
    <div className="flex flex-col items-center justify-center py-12 px-4 animate-in fade-in duration-700">
      <h2 className="text-3xl font-bold text-slate-800 mb-2 text-center">{t.homeTitle}</h2>
      <p className="text-slate-500 mb-12 text-center max-w-md">{t.homeSubtitle}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <button
          onClick={() => setCurrentView(View.LESSON)}
          className="group flex flex-col p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-400 transition-all text-left"
        >
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">{t.shortLessons}</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Aprenda 5 palavras essenciais com exemplos práticos para o seu dia a dia.
          </p>
        </button>

        <button
          onClick={() => setCurrentView(View.CONVERSATION)}
          className="group flex flex-col p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-400 transition-all text-left"
        >
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">{t.shortConversations}</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Mergulhe em diálogos reais e expanda seu vocabulário em contexto.
          </p>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      <Header 
        uiLang={uiLang} 
        onLangChange={setUiLang} 
        onHomeClick={() => setCurrentView(View.HOME)}
        t={t}
      />
      
      <main className="flex-grow container mx-auto px-4 max-w-6xl">
        {currentView === View.HOME && renderHome()}
        {currentView === View.LESSON && <LessonView uiLang={uiLang} t={t} onBack={() => setCurrentView(View.HOME)} />}
        {currentView === View.CONVERSATION && <ConversationView uiLang={uiLang} t={t} onBack={() => setCurrentView(View.HOME)} />}
      </main>

      <Footer t={t} />
    </div>
  );
};

export default App;
