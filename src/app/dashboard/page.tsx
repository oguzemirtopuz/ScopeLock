'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { mockQuotes } from '@/lib/mock-data';
import { MetricCard } from '@/components/dashboard/MetricCard';
import {
  FileText,
  DollarSign,
  CheckCircle,
  Clock,
  ArrowRight,
  ExternalLink,
  PlusCircle,
  Copy,
} from 'lucide-react';
import { toast } from 'sonner';

export default function DashboardOverviewPage() {
  const { t, formatAmount, formatDate, getStatusBadge } = useLanguage();
  const [quotes] = useState(mockQuotes);

  const totalQuotesCount = quotes.length;
  const totalVolume = quotes.reduce((acc, q) => acc + q.totalAmount, 0);
  const signedQuotes = quotes.filter((q) => q.status === 'signed');
  const signRate = totalQuotesCount > 0 ? Math.round((signedQuotes.length / totalQuotesCount) * 100) : 0;

  const handleCopyLink = (token: string) => {
    const url = `${window.location.origin}/quote/${token}`;
    navigator.clipboard.writeText(url);
    toast.success(t.common.copied);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t.dashboard.title}
          </h1>
          <p className="text-zinc-400 text-sm mt-1">{t.dashboard.subtitle}</p>
        </div>
        <Link
          href="/dashboard/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-md shadow-sky-500/20 transition-all hover:scale-105 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t.dashboard.quickNewQuote}</span>
        </Link>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title={t.dashboard.totalQuotes}
          value={String(totalQuotesCount)}
          subtitle={t.quotes.filterStatus}
          icon={FileText}
          trend="+33%"
          trendUp={true}
        />
        <MetricCard
          title={t.dashboard.activeVolume}
          value={formatAmount(totalVolume, 'TRY')}
          subtitle="TRY / USD"
          icon={DollarSign}
          trend="+18%"
          trendUp={true}
        />
        <MetricCard
          title={t.dashboard.signedRate}
          value={`%${signRate}`}
          subtitle="B2B Benchmark %45"
          icon={CheckCircle}
          trend="+37%"
          trendUp={true}
        />
        <MetricCard
          title={t.dashboard.avgTurnaround}
          value="18 saat"
          subtitle="Teklif ➔ İmza"
          icon={Clock}
          trend="-65%"
          trendUp={true}
        />
      </div>

      {/* Recent Proposals Table */}
      <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-6 border-b border-zinc-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-sky-400" />
            <h2 className="text-base font-semibold text-white">{t.dashboard.recentQuotes}</h2>
          </div>
          <Link
            href="/dashboard/quotes"
            className="text-xs font-medium text-sky-400 hover:text-sky-300 flex items-center gap-1 transition-colors"
          >
            <span>{t.common.view}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-300">
            <thead className="bg-zinc-950/60 text-xs text-zinc-400 uppercase font-mono border-b border-zinc-800/60">
              <tr>
                <th className="py-3.5 px-6">{t.quotes.client}</th>
                <th className="py-3.5 px-6">{t.quotes.project}</th>
                <th className="py-3.5 px-6">{t.quotes.amount}</th>
                <th className="py-3.5 px-6">{t.common.status}</th>
                <th className="py-3.5 px-6 text-right">{t.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {quotes.map((quote) => {
                const badge = getStatusBadge(quote.status);
                return (
                  <tr key={quote.id} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-medium text-white">{quote.clientName}</div>
                      <div className="text-xs text-zinc-500">{quote.clientCompany || quote.clientEmail}</div>
                    </td>
                    <td className="py-4 px-6 max-w-xs truncate">
                      <div className="font-medium text-zinc-200 truncate">{quote.projectTitle}</div>
                      <div className="text-xs text-zinc-500">{formatDate(quote.createdAt)}</div>
                    </td>
                    <td className="py-4 px-6 font-semibold text-white">
                      {formatAmount(quote.totalAmount, quote.currency)}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${badge.color}`}>
                        {badge.label}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(quote.publicToken)}
                        title={t.quotes.copyLink}
                        className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <Link
                        href={`/quote/${quote.publicToken}`}
                        target="_blank"
                        title={t.quotes.viewLive}
                        className="inline-flex p-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
