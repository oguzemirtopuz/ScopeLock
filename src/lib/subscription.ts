export interface SubscriptionTier {
  id: 'free' | 'pro';
  name: string;
  priceUSD: number;
  priceTRY: number;
  features: string[];
}

export const SUBSCRIPTION_TIERS: Record<string, SubscriptionTier> = {
  free: {
    id: 'free',
    name: 'Starter (Açık Kaynak)',
    priceUSD: 0,
    priceTRY: 0,
    features: [
      'Aylık 5 aktif teklif ve kapsam kilidi',
      'Gemini 1.5 Flash AI kapsam motoru',
      'Canlı mobil uyumlu müşteri onay linki',
      'Temel e-posta bildirimleri',
      'Scope Creep kalkanı',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro Agency',
    priceUSD: 29,
    priceTRY: 850,
    features: [
      'Sınırsız teklif ve kapsam kilidi',
      'Özel ajans alan adı (quotes.youragency.com)',
      'PDF dışa aktarma ve ıslak imza desteği',
      'Canlı webhook ve CRM entegrasyonları',
      'Öncelikli Gemini AI yanıt süresi',
    ],
  },
};
