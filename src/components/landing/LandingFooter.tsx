'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { ShieldCheck, Heart } from 'lucide-react';

export const LandingFooter: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-12 border-t border-zinc-900 bg-zinc-950 text-zinc-500 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-sky-500" />
          <span className="font-semibold text-white">ScopeLock</span>
          <span className="text-zinc-600">|</span>
          <span className="text-xs text-zinc-400">{t.common.tagline}</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-zinc-400">
          <span>{t.common.poweredBy}</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 inline fill-rose-500" />
        </div>

        <div className="flex items-center gap-4 text-xs">
          <Link href="/dashboard" className="hover:text-zinc-300 transition-colors">
            {t.nav.dashboard}
          </Link>
          <Link href="/dashboard/simulator" className="hover:text-zinc-300 transition-colors">
            {t.nav.simulator}
          </Link>
          <Link href="/login" className="hover:text-zinc-300 transition-colors">
            {t.nav.login}
          </Link>
        </div>
      </div>
    </footer>
  );
};
