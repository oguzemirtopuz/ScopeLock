'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { mockAgency } from '@/lib/mock-data';
import { Currency } from '@/lib/types';
import { Settings, Check, Building2, CreditCard, Percent } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { t } = useLanguage();

  const [agencyName, setAgencyName] = useState(mockAgency.name);
  const [email, setEmail] = useState(mockAgency.email);
  const [iban, setIban] = useState(mockAgency.iban || '');
  const [paymentLink, setPaymentLink] = useState(mockAgency.paymentLink || '');
  const [defaultCurrency, setDefaultCurrency] = useState<Currency>(mockAgency.defaultCurrency);
  const [taxRate, setTaxRate] = useState<number>(mockAgency.taxRate);
  const [termsNotice, setTermsNotice] = useState(mockAgency.termsNotice || '');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t.settings.saveSuccess);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.settings.title}
        </h1>
        <p className="text-zinc-400 text-sm mt-1">{t.settings.subtitle}</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card */}
        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 border-b border-zinc-800/80 pb-3 text-white font-semibold text-base">
            <Building2 className="w-4 h-4 text-sky-400" />
            <span>Ajans / Kurum Kimliği</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">{t.settings.agencyName}</label>
              <input
                type="text"
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">{t.settings.agencyEmail}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>
        </div>

        {/* Payment & Banking */}
        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 border-b border-zinc-800/80 pb-3 text-white font-semibold text-base">
            <CreditCard className="w-4 h-4 text-emerald-400" />
            <span>Finans & Banka Bilgileri</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">{t.settings.iban}</label>
              <input
                type="text"
                value={iban}
                onChange={(e) => setIban(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">{t.settings.paymentLink}</label>
              <input
                type="url"
                value={paymentLink}
                onChange={(e) => setPaymentLink(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">{t.settings.defaultCurrency}</label>
              <select
                value={defaultCurrency}
                onChange={(e) => setDefaultCurrency(e.target.value as Currency)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
              >
                <option value="TRY">TRY (₺)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">{t.settings.defaultTax}</label>
              <input
                type="number"
                min={0}
                max={50}
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>
        </div>

        {/* Legal Terms & Disclaimer */}
        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-4 shadow-xl">
          <label className="block text-xs font-medium text-zinc-400 mb-1">{t.settings.termsNotice}</label>
          <textarea
            rows={3}
            value={termsNotice}
            onChange={(e) => setTermsNotice(e.target.value)}
            className="w-full p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500 resize-none"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm shadow-md shadow-sky-500/20 transition-all hover:scale-105"
          >
            <Check className="w-4 h-4" />
            <span>{t.settings.saveBtn}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
