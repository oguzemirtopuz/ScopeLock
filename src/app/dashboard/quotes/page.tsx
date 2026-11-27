'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { mockQuotes } from '@/lib/mock-data';
import { QuoteStatus } from '@/lib/types';
import {
  FileText,
  Search,
  ExternalLink,
  Copy,
  PlusCircle,
  Filter,
} from 'lucide-react';
import { toast } from 'sonner';

export default function QuotesListPage() {
  const { t, formatAmount, formatDate, getStatusBadge } = useLanguage();
  const [quotes] = useState(mockQuotes);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredQuotes = quotes.filter((q) => {
    const matchesSearch =
      q.clientName.toLowerCase().includes(search.toLowerCase()) ||
      (q.clientCompany && q.clientCompany.toLowerCase().includes(search.toLowerCase())) ||
      q.projectTitle.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'all' || q.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleCopyLink = (token: string) => {
    const url = `${window.location.origin}/quote/${token}`;
    navigator.clipboard.writeText(url);
    toast.success(t.common.copied);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t.quotes.title}
          </h1>
          <p className="text-zinc-400 text-sm mt-1">{t.quotes.subtitle}</p>
        </div>
        <Link
          href="/dashboard/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-md shadow-sky-500/20 transition-all hover:scale-105 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t.dashboard.quickNewQuote}</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.quotes.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-sky-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Filter className="w-4 h-4 text-zinc-500" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-sm text-zinc-300 focus:outline-none focus:border-sky-500 transition-colors"
          >
            <option value="all">{t.quotes.filterStatus}</option>
            <option value="draft">Taslak / Draft</option>
            <option value="sent">Gönderildi / Sent</option>
            <option value="viewed">Görüntülendi / Viewed</option>
            <option value="signed">İmzalandı / Signed</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-xl">
        {filteredQuotes.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-white mb-1">{t.quotes.emptyTitle}</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">{t.quotes.emptyDesc}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-300">
              <thead className="bg-zinc-950/60 text-xs text-zinc-400 uppercase font-mono border-b border-zinc-800/60">
                <tr>
                  <th className="py-3.5 px-6">{t.quotes.client}</th>
                  <th className="py-3.5 px-6">{t.quotes.project}</th>
                  <th className="py-3.5 px-6">{t.quotes.amount}</th>
                  <th className="py-3.5 px-6">{t.quotes.deposit}</th>
                  <th className="py-3.5 px-6">{t.common.status}</th>
                  <th className="py-3.5 px-6 text-right">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {filteredQuotes.map((quote) => {
                  const badge = getStatusBadge(quote.status as QuoteStatus);
                  return (
                    <tr key={quote.id} className="hover:bg-zinc-800/30 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-semibold text-white">{quote.clientName}</div>
                        <div className="text-xs text-zinc-500">{quote.clientCompany || quote.clientEmail}</div>
                      </td>
                      <td className="py-4 px-6 max-w-sm">
                        <div className="font-medium text-zinc-200 line-clamp-1">{quote.projectTitle}</div>
                        <div className="text-xs text-zinc-500">
                          {formatDate(quote.createdAt)} &middot; {quote.items.length} teslimat kalemi
                        </div>
                      </td>
                      <td className="py-4 px-6 font-bold text-white">
                        {formatAmount(quote.totalAmount, quote.currency)}
                      </td>
                      <td className="py-4 px-6 text-xs text-zinc-400">
                        <span className="text-emerald-400 font-semibold">
                          {formatAmount(quote.depositAmount, quote.currency)}
                        </span>{' '}
                        (%{quote.depositPercent})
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
                          className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <Link
                          href={`/quote/${quote.publicToken}`}
                          target="_blank"
                          title={t.quotes.viewLive}
                          className="inline-flex p-2 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 transition-colors"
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
        )}
      </div>
    </div>
  );
}
