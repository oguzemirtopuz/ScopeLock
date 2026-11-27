'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Cpu, Sparkles, Clock, CheckCircle2, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';

export default function SimulatorPage() {
  const { t, lang, formatAmount } = useLanguage();
  const [prompt, setPrompt] = useState(t.simulator.samplePrompt1);
  const [isSimulating, setIsSimulating] = useState(false);
  const [latency, setLatency] = useState<number | null>(null);
  const [result, setResult] = useState<any | null>(null);

  const handleRun = async () => {
    setIsSimulating(true);
    const start = performance.now();

    try {
      const res = await fetch('/api/generate-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, lang, currency: 'TRY' }),
      });
      const data = await res.json();
      const end = performance.now();
      setLatency(Math.round(end - start));

      if (data.success && data.scope) {
        setResult(data.scope);
        toast.success(lang === 'tr' ? 'Simülasyon başarıyla tamamlandı!' : 'Simulation completed successfully!');
      } else {
        toast.error('Simülasyon yanıt üretemedi.');
      }
    } catch {
      toast.error('Bağlantı hatası.');
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
          <Cpu className="w-7 h-7 text-sky-400" />
          <span>{t.simulator.title}</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-1">{t.simulator.subtitle}</p>
      </div>

      {/* Simulator Control Box */}
      <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-4 shadow-xl">
        <div>
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
            Örnek Senaryo Seç veya Serbest Prompt Yaz
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {[t.simulator.samplePrompt1, t.simulator.samplePrompt2, t.simulator.samplePrompt3].map((sample, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPrompt(sample)}
                className="text-xs px-3 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors truncate max-w-xs"
              >
                #{i + 1} {sample.slice(0, 35)}...
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-sky-500 transition-colors resize-none"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-4 text-xs text-zinc-400">
            {latency !== null && (
              <span className="flex items-center gap-1 text-emerald-400">
                <Clock className="w-3.5 h-3.5" />
                {t.simulator.latencyLabel}: <strong>{latency} ms</strong>
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleRun}
            disabled={isSimulating}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-md shadow-sky-500/20 transition-all hover:scale-105 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isSimulating ? t.simulator.simulating : t.simulator.runSimBtn}</span>
          </button>
        </div>
      </div>

      {/* Generated Result Preview */}
      {result && (
        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-6 shadow-xl animate-fade-in">
          <div className="border-b border-zinc-800/80 pb-4">
            <span className="text-xs font-mono uppercase text-sky-400 tracking-wider">
              {t.simulator.resultTitle}
            </span>
            <h2 className="text-xl font-bold text-white mt-1">{result.projectTitle}</h2>
            <p className="text-sm text-zinc-400 mt-1">{result.projectOverview}</p>
          </div>

          {/* Line items */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase font-mono text-zinc-400">
              {t.quoteView.deliverablesTitle} ({result.items?.length})
            </h3>
            <div className="space-y-2">
              {result.items?.map((it: any, i: number) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-white">{it.title}</h4>
                    <p className="text-xs text-zinc-400">{it.description}</p>
                  </div>
                  <span className="text-sm font-bold text-sky-400 shrink-0 ml-4">
                    {formatAmount(it.total || it.unitPrice, result.currency || 'TRY')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Out of Scope Shield */}
          {result.outOfScopeItems && (
            <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-400 uppercase font-mono">
                <ShieldAlert className="w-4 h-4" />
                <span>{t.newQuote.outOfScopeTitle}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {result.outOfScopeItems.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">&times;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
