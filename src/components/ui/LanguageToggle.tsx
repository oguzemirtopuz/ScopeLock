'use client';

import React from 'react';
import { useLanguage } from '@/lib/i18n';
import { Globe } from 'lucide-react';

export const LanguageToggle: React.FC = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-full p-1 text-xs font-medium">
      <Globe className="w-3.5 h-3.5 ml-1 text-zinc-400" />
      <button
        type="button"
        onClick={() => setLang('tr')}
        className={`px-2 py-0.5 rounded-full transition-colors ${
          lang === 'tr'
            ? 'bg-sky-500 text-white font-semibold'
            : 'text-zinc-400 hover:text-white'
        }`}
      >
        TR
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2 py-0.5 rounded-full transition-colors ${
          lang === 'en'
            ? 'bg-sky-500 text-white font-semibold'
            : 'text-zinc-400 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
};
