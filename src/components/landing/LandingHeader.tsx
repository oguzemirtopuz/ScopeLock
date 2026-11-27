'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export const LandingHeader: React.FC = () => {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-zinc-950/80 border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-white tracking-tight">
            Scope<span className="text-sky-400">Lock</span>
          </span>
        </Link>

        <nav className="flex items-center gap-3">
          <LanguageToggle />
          <Link
            href="/dashboard"
            className="hidden sm:inline-flex items-center text-sm font-medium text-zinc-300 hover:text-white px-3 py-1.5 rounded-lg transition-colors"
          >
            {t.nav.dashboard}
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 rounded-lg shadow-md shadow-sky-500/20 transition-all hover:gap-2"
          >
            <span>{t.nav.openApp}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </nav>
      </div>
    </header>
  );
};
