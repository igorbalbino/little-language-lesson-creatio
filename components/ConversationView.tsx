
import React, { useState } from 'react';
import { AppLanguage, TranslationStrings, ConversationData } from '../types';
import { generateConversation } from '../services/geminiService';

interface ConversationViewProps {
  uiLang: AppLanguage;
  t: TranslationStrings;
  onBack: () => void;
}

const ConversationView: React.FC<ConversationViewProps> = ({ uiLang, t, onBack }) => {
  const [targetLang, setTargetLang] = useState('English');
  const [theme, setTheme] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversation, setConversation] = useState<ConversationData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!theme.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await generateConversation(targetLang, theme, uiLang);
      setConversation(data);
    } catch (err) {
      console.error(err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  if (conversation) {
    return (
      <div className="py-8 max-w-3xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
        <button onClick={() => setConversation(null)} className="text-emerald-600 font-medium flex items-center mb-6 hover:underline">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          {t.back}
        </button>
        
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">{conversation.title}</h2>
          
          <div className="mb-12">
            <h3 className="text-xs uppercase tracking-widest text-emerald-600 font-black mb-4 flex items-center">
              <span className="h-px bg-emerald-100 flex-grow mr-3"></span>
              {t.keyWords}
              <span className="h-px bg-emerald-100 flex-grow ml-3"></span>
            </h3>
            <div className="flex flex-wrap gap-3">
              {conversation.keywords.map((kw, i) => (
                <div key={i} className="bg-emerald-50 rounded-full px-4 py-2 border border-emerald-100 shadow-sm flex flex-col items-center">
                  <span className="text-emerald-800 font-bold">{kw.word}</span>
                  <span className="text-emerald-600 text-[10px] leading-tight font-medium">{kw.meaning}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
             <h3 className="text-xs uppercase tracking-widest text-slate-400 font-black mb-6 text-center">{t.dialogue}</h3>
            {conversation.dialogue.map((turn, i) => (
              <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'items-start' : 'items-end'}`}>
                <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${
                  i % 2 === 0 
                  ? 'bg-slate-100 text-slate-800 rounded-bl-none' 
                  : 'bg-emerald-600 text-white rounded-br-none'
                }`}>
                  <p className="text-[10px] uppercase font-bold opacity-70 mb-1">{turn.speaker}</p>
                  <p className="text-sm md:text-base leading-relaxed">{turn.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 max-w-xl mx-auto">
      <button onClick={onBack} className="text-slate-400 font-medium flex items-center mb-6 hover:text-slate-600 transition-colors">
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
        {t.back}
      </button>

      <div className="bg-white rounded-3xl p-10 shadow-lg border border-slate-100">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">{t.shortConversations}</h2>
          <p className="text-slate-500">Pratique a escuta e leitura com diálogos situacionais.</p>
        </div>

        <form onSubmit={handleGenerate} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">{t.selectTargetLanguage}</label>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            >
              <option value="Português">Português</option>
              <option value="English">English</option>
              <option value="日本語">Japanese</option>
              <option value="Español">Spanish</option>
              <option value="Français">French</option>
              <option value="Deutsch">German</option>
              <option value="Italiano">Italian</option>
              <option value="中文">Chinese</option>
              <option value="Ελληνικά">Ελληνικά (Greek)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">{t.selectTheme}</label>
            <input
              type="text"
              required
              placeholder={t.themePlaceholder}
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {t.loading}
              </span>
            ) : t.generate}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ConversationView;
