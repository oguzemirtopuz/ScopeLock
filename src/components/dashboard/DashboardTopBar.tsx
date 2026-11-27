'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { PlusCircle, ShieldCheck } from 'lucide-react';

export const DashboardTopBar: React.FC = () => {
  const { t } = useLanguage();

  return (
    <header className="h-16 border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{t.common.demoMode}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <LanguageToggle />
        <Link
          href="/dashboard/new"
          className="inline-flex items-center gap-1.5 text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-white px-3.5 py-2 rounded-lg shadow-sm shadow-sky-500/20 transition-all hover:scale-105"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>{t.dashboard.quickNewQuote}</span>
        </Link>
        <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-bold text-zinc-300">
          OE
        </div>
      </div>
    </header>
  );
};
