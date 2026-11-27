'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { ShieldAlert, Sparkles, ArrowRight, CheckCircle2, Clock } from 'lucide-react';

export const LandingHero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative pt-12 pb-20 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-sky-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[250px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold tracking-wide uppercase mb-6 animate-pulse">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>{t.landing.badge}</span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-[1.1]">
          {t.landing.heroTitle1}{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-300 to-rose-500">
            {t.landing.heroTitle2}
          </span>{' '}
          {t.landing.heroTitle3}
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          {t.landing.heroSubtitle}
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/dashboard/new"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-base shadow-xl shadow-sky-500/25 transition-all hover:scale-[1.02]"
          >
            <Sparkles className="w-5 h-5" />
            <span>{t.landing.ctaPrimary}</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
          <Link
            href="/dashboard/simulator"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white font-semibold text-base transition-all"
          >
            <span>{t.landing.ctaSecondary}</span>
          </Link>
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto pt-8 border-t border-zinc-800/80">
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-1.5">
              <Clock className="w-6 h-6 text-sky-400" />
              {t.landing.stat1Val}
            </span>
            <span className="text-xs sm:text-sm text-zinc-400 mt-1">{t.landing.stat1Label}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-emerald-400 flex items-center gap-1.5">
              <ShieldAlert className="w-6 h-6" />
              {t.landing.stat2Val}
            </span>
            <span className="text-xs sm:text-sm text-zinc-400 mt-1">{t.landing.stat2Label}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-indigo-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-6 h-6" />
              {t.landing.stat3Val}
            </span>
            <span className="text-xs sm:text-sm text-zinc-400 mt-1">{t.landing.stat3Label}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
