'use client';

import React from 'react';
import { useLanguage } from '@/lib/i18n';

export const LandingHowItWorks: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    {
      num: '01',
      title: t.landing.howStep1Title,
      desc: t.landing.howStep1Desc,
    },
    {
      num: '02',
      title: t.landing.howStep2Title,
      desc: t.landing.howStep2Desc,
    },
    {
      num: '03',
      title: t.landing.howStep3Title,
      desc: t.landing.howStep3Desc,
    },
  ];

  return (
    <section className="py-20 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {t.landing.howItWorksTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 relative flex flex-col justify-between"
            >
              <div>
                <span className="text-5xl font-black text-sky-500/20 mb-4 block font-mono">
                  {step.num}
                </span>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
