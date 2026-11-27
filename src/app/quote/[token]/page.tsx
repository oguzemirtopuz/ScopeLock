'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { mockQuotes, mockAgency } from '@/lib/mock-data';
import { Quote } from '@/lib/types';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import {
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  Lock,
  Printer,
  Copy,
  CreditCard,
  Building2,
  Calendar,
} from 'lucide-react';
import { toast } from 'sonner';

export default function PublicQuotePage({
  params,
}: {
  params: { token: string };
}) {
  const { token } = params;
  const { t, formatAmount, formatDate } = useLanguage();

  // Find quote by token or fallback to mock
  const initialQuote =
    mockQuotes.find((q) => q.publicToken === token) ||
    {
      ...mockQuotes[0],
      publicToken: token,
      status: 'viewed',
      signedAt: undefined,
      signedBy: undefined,
    };

  const [quote, setQuote] = useState<Quote>(initialQuote);
  const [signerName, setSignerName] = useState(quote.clientName);
  const [signerTitle, setSignerTitle] = useState('Kurucu / Yetkili');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isSigning, setIsSigning] = useState(false);

  const isAlreadySigned = quote.status === 'signed';

  const handleSign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) {
      toast.error('Lütfen sözleşme ve kapsam sınırlarını onaylayın.');
      return;
    }
    if (!signerName.trim()) {
      toast.error('Lütfen imzalayan yetkili adını girin.');
      return;
    }

    setIsSigning(true);
    try {
      const res = await fetch('/api/sign-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: quote.publicToken,
          signerName,
          signerTitle,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setQuote((prev) => ({
          ...prev,
          status: 'signed',
          signedAt: data.signedAt || new Date().toISOString(),
          signedBy: `${signerName} (${signerTitle})`,
          signatureData: `${signerName} // Token ${quote.publicToken}`,
        }));
        toast.success(t.quoteView.signedSuccessBadge);
      } else {
        toast.error('İmza işlemi tamamlanamadı.');
      }
    } catch {
      toast.error('Bağlantı hatası.');
    } finally {
      setIsSigning(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success(t.common.copied);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between selection:bg-sky-500 selection:text-white print:bg-white print:text-black">
      {/* Header Bar */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40 print:hidden">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center text-white">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="font-bold text-white tracking-tight">ScopeLock</span>
          </Link>

          <div className="flex items-center gap-3">
            <LanguageToggle />
            <button
              type="button"
              onClick={handleCopyLink}
              title={t.common.copy}
              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handlePrint}
              title={t.quoteView.printPdf}
              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Proposal Container */}
      <main className="max-w-4xl w-full mx-auto p-6 sm:p-10 my-6 space-y-8 print:p-0 print:my-0">
        {/* Official Header Badge */}
        <div className="text-center pb-6 border-b border-zinc-800/80">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-mono font-semibold uppercase tracking-wider mb-3">
            <Lock className="w-3.5 h-3.5" />
            {t.quoteView.publicBadge}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight print:text-black">
            {quote.projectTitle}
          </h1>
          <p className="text-xs text-zinc-400 mt-2 font-mono">
            Takip No: #{quote.publicToken.toUpperCase()} &middot; Geçerlilik: {formatDate(quote.validUntil)}
          </p>
        </div>

        {/* Signed Success Banner */}
        {isAlreadySigned && (
          <div className="p-6 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 text-emerald-400 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 shrink-0 text-emerald-400" />
              <div>
                <h3 className="text-sm font-bold tracking-tight uppercase font-mono">
                  {t.quoteView.signedSuccessBadge}
                </h3>
                <p className="text-xs text-emerald-300/80 mt-0.5">
                  {t.quoteView.signedByLabel}: <strong>{quote.signedBy}</strong> &middot; {t.quoteView.signedDetails}: {formatDate(quote.signedAt || '')}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30">
              HASH: VERIFIED
            </span>
          </div>
        )}

        {/* Parties Box */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 print:bg-transparent print:border-zinc-300">
          <div>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">
              {t.quoteView.preparedBy}
            </span>
            <div className="font-bold text-white text-base print:text-black">{mockAgency.name}</div>
            <div className="text-xs text-zinc-400 mt-0.5">{mockAgency.email}</div>
          </div>
          <div>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">
              {t.quoteView.preparedFor}
            </span>
            <div className="font-bold text-white text-base print:text-black">{quote.clientName}</div>
            <div className="text-xs text-zinc-400 mt-0.5">{quote.clientCompany || quote.clientEmail}</div>
          </div>
        </div>

        {/* Project Overview */}
        <div className="space-y-2">
          <h2 className="text-xs font-mono uppercase text-sky-400 tracking-wider">
            {t.quoteView.projectOverview}
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-900/40 p-5 rounded-2xl border border-zinc-800/60 print:bg-transparent print:text-black">
            {quote.projectOverview}
          </p>
        </div>

        {/* Deliverables Line Items */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono uppercase text-sky-400 tracking-wider">
            {t.quoteView.deliverablesTitle}
          </h2>
          <div className="divide-y divide-zinc-800/60 border border-zinc-800/80 rounded-2xl overflow-hidden bg-zinc-900/40 print:bg-transparent">
            {quote.items.map((it, idx) => (
              <div key={idx} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-semibold text-sm text-white print:text-black">
                    {idx + 1}. {it.title}
                  </div>
                  <div className="text-xs text-zinc-400 print:text-zinc-600">{it.description}</div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm font-bold text-white print:text-black">
                    {formatAmount(it.total, quote.currency)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SCOPE CREEP SHIELD (Explicitly Out of Scope) */}
        {quote.outOfScopeItems && quote.outOfScopeItems.length > 0 && (
          <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-3 print:bg-zinc-50 print:border-zinc-300">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-tight print:text-rose-700">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <span>{t.quoteView.outOfScopeTitle}</span>
            </div>
            <p className="text-xs text-zinc-400 print:text-zinc-600">
              {t.quoteView.outOfScopeNotice}
            </p>
            <ul className="space-y-2 pt-2">
              {quote.outOfScopeItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300 print:text-zinc-800">
                  <span className="text-rose-500 font-bold text-sm">&times;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Financial Overview & Deposit Requirements */}
        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-4 print:bg-transparent">
          <h2 className="text-xs font-mono uppercase text-sky-400 tracking-wider">
            {t.quoteView.financialsTitle}
          </h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-1 text-zinc-400">
              <span>{t.quoteView.subtotal}</span>
              <span className="font-semibold text-white print:text-black">{formatAmount(quote.totalAmount, quote.currency)}</span>
            </div>
            <div className="flex justify-between py-1 text-zinc-400 border-b border-zinc-800/80 pb-2">
              <span>{t.quoteView.tax} (%{mockAgency.taxRate})</span>
              <span className="font-semibold text-white print:text-black">{formatAmount(0, quote.currency)}</span>
            </div>
            <div className="flex justify-between py-2 text-base font-extrabold text-white print:text-black">
              <span>{t.quoteView.totalAmount}</span>
              <span className="text-xl text-sky-400 print:text-black">{formatAmount(quote.totalAmount, quote.currency)}</span>
            </div>
            <div className="flex justify-between py-2 text-sm font-bold text-emerald-400 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
              <span>{t.quoteView.depositDue} (%{quote.depositPercent})</span>
              <span className="text-base">{formatAmount(quote.depositAmount, quote.currency)}</span>
            </div>
          </div>
        </div>

        {/* Deposit Wire & Payment Info (Visible after signing or if pending deposit) */}
        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-3 print:bg-transparent">
          <div className="flex items-center gap-2 text-white font-semibold text-sm">
            <CreditCard className="w-4 h-4 text-sky-400" />
            <span>{t.quoteView.paymentDetailsTitle}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs">
              <span className="text-zinc-500 block">{t.quoteView.ibanLabel}</span>
              <span className="font-mono text-zinc-200 font-semibold">{mockAgency.iban}</span>
            </div>
            {mockAgency.paymentLink && (
              <a
                href={mockAgency.paymentLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 text-xs font-semibold transition-colors"
              >
                <span>{t.quoteView.payOnlineBtn}</span>
              </a>
            )}
          </div>
        </div>

        {/* Digital Signature & Approval Section */}
        {!isAlreadySigned ? (
          <form
            onSubmit={handleSign}
            className="p-8 rounded-2xl bg-zinc-900 border-2 border-sky-500/40 space-y-6 shadow-2xl print:hidden"
          >
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Lock className="w-5 h-5 text-sky-400" />
                <span>{t.quoteView.signSectionTitle}</span>
              </h2>
              <p className="text-xs text-zinc-400 mt-1">{t.quoteView.signSectionDesc}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">
                  {t.quoteView.signerFullName}
                </label>
                <input
                  type="text"
                  required
                  value={signerName}
                  onChange={(e) => setSignerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">
                  {t.quoteView.signerTitle}
                </label>
                <input
                  type="text"
                  required
                  value={signerTitle}
                  onChange={(e) => setSignerTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <input
                type="checkbox"
                id="agree"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-sky-500 focus:ring-0"
              />
              <label htmlFor="agree" className="text-xs text-zinc-300 cursor-pointer">
                {t.quoteView.agreeCheckbox}
              </label>
            </div>

            <button
              type="submit"
              disabled={isSigning || !agreeTerms}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-base shadow-xl shadow-emerald-500/20 transition-all hover:scale-[1.01] disabled:opacity-50"
            >
              {isSigning ? t.quoteView.signing : t.quoteView.signButton}
            </button>
          </form>
        ) : (
          <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 text-center space-y-1">
            <span className="text-xs font-mono text-zinc-500 uppercase">
              {t.quoteView.signedSuccessBadge}
            </span>
            <div className="text-sm font-semibold text-emerald-400">
              {quote.signatureData}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-zinc-900 text-center text-xs text-zinc-600 print:hidden">
        ScopeLock &middot; {t.common.poweredBy}
      </footer>
    </div>
  );
}
