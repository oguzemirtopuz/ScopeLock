'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/i18n';
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  Cpu,
  Settings,
  ShieldCheck,
  LogOut,
  ExternalLink,
} from 'lucide-react';

export const DashboardSidebar: React.FC = () => {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems = [
    { href: '/dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { href: '/dashboard/quotes', label: t.nav.quotes, icon: FileText },
    { href: '/dashboard/new', label: t.nav.newQuote, icon: PlusCircle, highlight: true },
    { href: '/dashboard/simulator', label: t.nav.simulator, icon: Cpu },
    { href: '/dashboard/settings', label: t.nav.settings, icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-zinc-800/80 bg-zinc-950 flex flex-col justify-between shrink-0 min-h-screen">
      <div>
        {/* Brand */}
        <div className="h-16 px-6 flex items-center border-b border-zinc-800/80">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-600 to-indigo-500 flex items-center justify-center shadow-md shadow-sky-500/20">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-base text-white tracking-tight">
              Scope<span className="text-sky-400">Lock</span>
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <div className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-sm'
                    : item.highlight
                    ? 'text-white hover:bg-zinc-900 border border-transparent'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-sky-400' : item.highlight ? 'text-sky-400' : 'text-zinc-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer Quick Links */}
      <div className="p-4 border-t border-zinc-800/80 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 rounded-lg text-xs text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
        >
          <span>Landing Preview</span>
          <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
        </Link>
        <Link
          href="/login"
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-rose-400/80 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{t.nav.logout}</span>
        </Link>
      </div>
    </aside>
  );
};
