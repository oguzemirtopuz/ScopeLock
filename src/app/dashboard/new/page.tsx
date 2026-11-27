'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/i18n';
import { Currency, QuoteItem } from '@/lib/types';
import {
  Sparkles,
  ShieldAlert,
  Plus,
  Trash2,
  Lock,
  ArrowRight,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';

export default function NewQuotePage() {
  const router = useRouter();
  const { t, lang, formatAmount } = useLanguage();

  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Form Fields
  const [clientName, setClientName] = useState('Emre Vural');
  const [clientEmail, setClientEmail] = useState('emre@vuraldigital.com');
  const [clientCompany, setClientCompany] = useState('Vural Digital Ltd.');
  const [projectTitle, setProjectTitle] = useState('Modern B2B Müşteri Portalı ve Fiyatlandırma Sistemi');
  const [projectOverview, setProjectOverview] = useState('Next.js 14, Tailwind CSS ve Supabase mimarisi ile kurum içi teklif ve kapsam onay platformu.');
  const [currency, setCurrency] = useState<Currency>('TRY');
  const [depositPercent, setDepositPercent] = useState<number>(50);
  const [validDays, setValidDays] = useState<number>(14);

  // Items & Out of scope
  const [items, setItems] = useState<QuoteItem[]>([
    {
      id: 'item-init-1',
      title: 'Mimari Tasarım ve Veritabanı Şeması',
      description: 'PostgreSQL şeması, RLS politikaları ve veri modelleri kurulumu.',
      quantity: 1,
      unitPrice: 15000,
      total: 15000,
    },
    {
      id: 'item-init-2',
      title: 'Çift Dilli Arayüz & Müşteri Onay Portalı',
      description: 'Responsive arayüz, dijital imza mekanizması ve anlık durum bildirimleri.',
      quantity: 1,
      unitPrice: 20000,
      total: 20000,
    },
  ]);

  const [outOfScopeItems, setOutOfScopeItems] = useState<string[]>([
    'Yerel mobil uygulama (iOS/Android native) geliştirilmesi fiyata dahil değildir; uygulama responsif web olarak çalışacaktır.',
    'Logo, kurumsal kimlik ve marka tasarımı müşteri tarafından sağlanacaktır.',
    '2 tur revizyondan sonraki ek talepler saatlik 1.500 ₺ olarak faturalandırılır.',
  ]);

  const [newOutOfScope, setNewOutOfScope] = useState('');

  // AI Generator Trigger
  const handleGenerateAI = async () => {
    if (!aiPrompt.trim()) {
      toast.error('Lütfen bir proje tanımı yazın.');
      return;
    }

    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt, lang, currency }),
      });

      const data = await res.json();
      if (data.success && data.scope) {
        setProjectTitle(data.scope.projectTitle);
        setProjectOverview(data.scope.projectOverview);
        setCurrency(data.scope.currency || currency);
        setDepositPercent(data.scope.depositPercent || 50);

        setItems(
          data.scope.items.map((it: any, idx: number) => ({
            id: `gen-${idx}-${Date.now()}`,
            title: it.title,
            description: it.description,
            quantity: it.quantity || 1,
            unitPrice: it.unitPrice || 10000,
            total: (it.quantity || 1) * (it.unitPrice || 10000),
          }))
        );

        if (Array.isArray(data.scope.outOfScopeItems)) {
          setOutOfScopeItems(data.scope.outOfScopeItems);
        }

        toast.success(lang === 'tr' ? 'AI kapsamı ve teklif kalemlerini başarıyla üretti!' : 'AI generated scope & line items successfully!');
      } else {
        toast.error('AI üretimi başarısız oldu.');
      }
    } catch {
      toast.error('Bağlantı hatası.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Calculations
  const subtotal = items.reduce((acc, it) => acc + it.total, 0);
  const depositAmount = Math.round((subtotal * depositPercent) / 100);

  const handleAddItem = () => {
    const newItem: QuoteItem = {
      id: `custom-${Date.now()}`,
      title: 'Yeni Teslimat Modülü',
      description: 'Teslimat kapsam ve teknik detay açıklaması.',
      quantity: 1,
      unitPrice: 5000,
      total: 5000,
    };
    setItems([...items, newItem]);
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter((it) => it.id !== id));
  };

  const handleItemChange = (id: string, field: keyof QuoteItem, value: any) => {
    setItems(
      items.map((it) => {
        if (it.id !== id) return it;
        const updated = { ...it, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updated.total = Number(updated.quantity) * Number(updated.unitPrice);
        }
        return updated;
      })
    );
  };

  const handleAddOutOfScope = () => {
    if (!newOutOfScope.trim()) return;
    setOutOfScopeItems([...outOfScopeItems, newOutOfScope.trim()]);
    setNewOutOfScope('');
  };

  const handleRemoveOutOfScope = (idx: number) => {
    setOutOfScopeItems(outOfScopeItems.filter((_, i) => i !== idx));
  };

  const handlePublish = () => {
    toast.success(t.newQuote.successCreated);
    const token = `sl-${Date.now().toString(36)}`;
    setTimeout(() => {
      router.push(`/quote/${token}`);
    }, 800);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.newQuote.title}
        </h1>
        <p className="text-zinc-400 text-sm mt-1">{t.newQuote.subtitle}</p>
      </div>

      {/* AI Prompt Box */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-sky-950/40 via-zinc-900 to-indigo-950/40 border border-sky-500/30 shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-2 mb-3 text-sky-400 font-semibold text-sm">
          <Sparkles className="w-4 h-4" />
          <span>{t.newQuote.aiPromptLabel}</span>
        </div>
        <textarea
          rows={3}
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
          placeholder={t.newQuote.aiPromptPlaceholder}
          className="w-full p-4 rounded-xl bg-zinc-950/90 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-sky-500 transition-colors resize-none"
        />
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleGenerateAI}
            disabled={isGenerating}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-md shadow-sky-500/20 transition-all hover:scale-105 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isGenerating ? t.newQuote.generating : t.newQuote.generateAiBtn}</span>
          </button>
        </div>
      </div>

      {/* Core Project & Client Details */}
      <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-4 shadow-xl">
        <h2 className="text-base font-semibold text-white border-b border-zinc-800/80 pb-3">
          {t.newQuote.manualDetails}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">{t.newQuote.clientName}</label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">{t.newQuote.clientEmail}</label>
            <input
              type="email"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">{t.newQuote.clientCompany}</label>
            <input
              type="text"
              value={clientCompany}
              onChange={(e) => setClientCompany(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-zinc-400 mb-1">{t.newQuote.projectTitle}</label>
            <input
              type="text"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">{t.newQuote.currency}</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
            >
              <option value="TRY">TRY (₺)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">{t.newQuote.depositPercent}</label>
            <input
              type="number"
              min={10}
              max={100}
              value={depositPercent}
              onChange={(e) => setDepositPercent(Number(e.target.value))}
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>
      </div>

      {/* Line Items Section */}
      <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
          <h2 className="text-base font-semibold text-white">{t.newQuote.itemsTitle}</h2>
          <button
            type="button"
            onClick={handleAddItem}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sky-400 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.newQuote.addItem}</span>
          </button>
        </div>

        <div className="space-y-3">
          {items.map((it) => (
            <div
              key={it.id}
              className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/90 flex flex-col sm:flex-row items-start sm:items-center gap-3"
            >
              <div className="flex-1 w-full space-y-1">
                <input
                  type="text"
                  value={it.title}
                  onChange={(e) => handleItemChange(it.id, 'title', e.target.value)}
                  placeholder={t.newQuote.itemTitle}
                  className="w-full bg-transparent font-semibold text-sm text-white focus:outline-none focus:text-sky-400"
                />
                <input
                  type="text"
                  value={it.description}
                  onChange={(e) => handleItemChange(it.id, 'description', e.target.value)}
                  placeholder={t.newQuote.itemDesc}
                  className="w-full bg-transparent text-xs text-zinc-400 focus:outline-none focus:text-zinc-200"
                />
              </div>

              <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto justify-between sm:justify-end">
                <div className="w-16">
                  <span className="block text-[10px] text-zinc-500 font-mono uppercase">{t.newQuote.itemQty}</span>
                  <input
                    type="number"
                    min={1}
                    value={it.quantity}
                    onChange={(e) => handleItemChange(it.id, 'quantity', Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-white text-center focus:outline-none"
                  />
                </div>
                <div className="w-28 text-right">
                  <span className="block text-[10px] text-zinc-500 font-mono uppercase">{t.newQuote.itemPrice}</span>
                  <input
                    type="number"
                    step={500}
                    value={it.unitPrice}
                    onChange={(e) => handleItemChange(it.id, 'unitPrice', Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-white text-right focus:outline-none"
                  />
                </div>
                <div className="w-24 text-right">
                  <span className="block text-[10px] text-zinc-500 font-mono uppercase">{t.newQuote.itemTotal}</span>
                  <span className="text-sm font-bold text-white">{formatAmount(it.total, currency)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(it.id)}
                  className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Totals Summary */}
        <div className="pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="text-xs text-zinc-400">
            Toplam <strong className="text-white">{items.length}</strong> teslimat kalemi
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="block text-xs text-zinc-400">{t.quoteView.totalAmount}</span>
              <span className="text-xl font-extrabold text-white">{formatAmount(subtotal, currency)}</span>
            </div>
            <div className="text-right">
              <span className="block text-xs text-emerald-400">{t.quoteView.depositDue} (%{depositPercent})</span>
              <span className="text-xl font-extrabold text-emerald-400">{formatAmount(depositAmount, currency)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scope Creep Shield (Explicitly Out of Scope) */}
      <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-rose-400 font-semibold text-base">
          <ShieldAlert className="w-5 h-5" />
          <span>{t.newQuote.outOfScopeTitle}</span>
        </div>
        <p className="text-xs text-zinc-400">{t.newQuote.outOfScopeHelp}</p>

        <div className="space-y-2">
          {outOfScopeItems.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-rose-900/40 text-xs text-zinc-300 gap-3"
            >
              <div className="flex items-center gap-2">
                <span className="text-rose-500 font-bold">&times;</span>
                <span>{item}</span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveOutOfScope(idx)}
                className="text-zinc-500 hover:text-rose-400 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-2 pt-2">
          <input
            type="text"
            value={newOutOfScope}
            onChange={(e) => setNewOutOfScope(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddOutOfScope())}
            placeholder={t.newQuote.outOfScopePlaceholder}
            className="flex-1 px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-rose-500"
          />
          <button
            type="button"
            onClick={handleAddOutOfScope}
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-rose-300 text-xs font-semibold transition-colors"
          >
            {t.newQuote.addOutOfScopeItem}
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={() => {
            toast.success(t.newQuote.saveDraft);
            router.push('/dashboard/quotes');
          }}
          className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-semibold text-sm transition-colors"
        >
          {t.newQuote.saveDraft}
        </button>
        <button
          type="button"
          onClick={handlePublish}
          className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-sky-500/25 transition-all hover:scale-[1.02]"
        >
          <Lock className="w-4 h-4" />
          <span>{t.newQuote.publishAndSend}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
