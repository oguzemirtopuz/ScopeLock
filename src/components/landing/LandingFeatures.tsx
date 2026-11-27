'use client';

import React from 'react';
import { useLanguage } from '@/lib/i18n';
import { Bot, Shield, FileSignature, Coins } from 'lucide-react';

export const LandingFeatures: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Bot,
      color: 'from-sky-500 to-blue-600',
      title: t.landing.feature1Title,
      desc: t.landing.feature1Desc,
    },
    {
      icon: Shield,
      color: 'from-rose-500 to-amber-600',
      title: t.landing.feature2Title,
      desc: t.landing.feature2Desc,
    },
    {
      icon: FileSignature,
      color: 'from-emerald-500 to-teal-600',
      title: t.landing.feature3Title,
      desc: t.landing.feature3Desc,
    },
    {
      icon: Coins,
      color: 'from-indigo-500 to-purple-600',
      title: t.landing.feature4Title,
      desc: t.landing.feature4Desc,
    },
  ];

  return (
    <section className="py-20 bg-zinc-950/60 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {t.landing.featuresTitle}
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            {t.landing.featuresSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-all hover:bg-zinc-900/90 group"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feat.color} flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feat.title}</h3>
                <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
