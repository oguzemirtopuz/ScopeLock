import { GoogleGenerativeAI } from '@google/generative-ai';
import { Currency, QuoteItem } from './types';

export interface GeneratedScope {
  projectTitle: string;
  projectOverview: string;
  currency: Currency;
  items: Omit<QuoteItem, 'id' | 'quoteId'>[];
  outOfScopeItems: string[];
  depositPercent: number;
}

export async function generateScopeWithGemini(
  prompt: string,
  lang: 'tr' | 'en' = 'tr',
  preferredCurrency: Currency = 'TRY'
): Promise<GeneratedScope> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.warn('[Gemini AI] GEMINI_API_KEY bulunamadı, akıllı yerel şablon devreye giriyor.');
    return getFallbackScope(prompt, lang, preferredCurrency);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const systemInstruction = `
You are a senior software architect and digital agency director at ScopeLock.
Your job is to analyze a raw client project brief and produce a professional, itemized B2B scope of work with realistic pricing and a crucial "OUT OF SCOPE" shield to eliminate scope creep.

Target Language: ${lang === 'tr' ? 'Turkish' : 'English'}
Currency: ${preferredCurrency}

You MUST return ONLY a clean JSON object without markdown or code fences, with the following exact schema:
{
  "projectTitle": "string",
  "projectOverview": "string",
  "currency": "${preferredCurrency}",
  "depositPercent": 50,
  "items": [
    {
      "title": "string",
      "description": "string",
      "quantity": 1,
      "unitPrice": 15000,
      "total": 15000
    }
  ],
  "outOfScopeItems": [
    "string (explicitly what is NOT included to protect against scope creep)"
  ]
}
`;

    const result = await model.generateContent([
      { text: systemInstruction },
      { text: `Analyze this client project specification and generate the structured scope: "${prompt}"` },
    ]);

    const responseText = result.response.text().trim();
    const cleanJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanJson) as GeneratedScope;

    return parsed;
  } catch (error) {
    console.error('[Gemini AI] API çağrısında hata oluştu, fallback kullanılıyor:', error);
    return getFallbackScope(prompt, lang, preferredCurrency);
  }
}

export function getFallbackScope(
  prompt: string,
  lang: 'tr' | 'en' = 'tr',
  currency: Currency = 'TRY'
): GeneratedScope {
  const isTr = lang === 'tr';
  const isUSD = currency === 'USD';
  const isEUR = currency === 'EUR';

  // Gerçekçi kur çarpanı
  const multiplier = isUSD ? 0.03 : isEUR ? 0.028 : 1;

  if (isTr) {
    return {
      projectTitle: prompt.length > 50 ? `${prompt.slice(0, 47)}...` : prompt || 'Özel B2B Web Platformu & Entegrasyon',
      projectOverview: 'Next.js 14, Tailwind CSS ve Supabase PostgreSQL mimarisi ile modern, performanslı ve ölçeklenebilir dijital çözüm.',
      currency,
      depositPercent: 50,
      items: [
        {
          title: 'Sistem Mimarisi ve Veritabanı Modeli',
          description: 'PostgreSQL şema tasarımı, RLS güvenlik kuralları ve TypeScript veri tiplerinin kurulması.',
          quantity: 1,
          unitPrice: Math.round(15000 * multiplier),
          total: Math.round(15000 * multiplier),
        },
        {
          title: 'Kullanıcı Arayüzü & Çift Dilli Dashboard',
          description: 'Responsive dark mode arayüz, TR/EN i18n altyapısı ve dinamik metrik bileşenleri.',
          quantity: 1,
          unitPrice: Math.round(22000 * multiplier),
          total: Math.round(22000 * multiplier),
        },
        {
          title: 'İş Mantığı ve API Entegrasyonları',
          description: 'Harici servis webhookları, ödeme akışı ve yapay zeka işleme uç noktaları.',
          quantity: 1,
          unitPrice: Math.round(18000 * multiplier),
          total: Math.round(18000 * multiplier),
        },
        {
          title: 'Uçtan Uca Doğrulama ve Canlıya Alma',
          description: 'Birim testler, ortam değişkenleri denetimi ve Vercel CI/CD dağıtım konfigürasyonu.',
          quantity: 1,
          unitPrice: Math.round(10000 * multiplier),
          total: Math.round(10000 * multiplier),
        },
      ],
      outOfScopeItems: [
        'Yerel mobil uygulama (iOS/Android native) geliştirilmesi fiyata dahil değildir; uygulama PWA olarak çalışacaktır.',
        'Logo, kurumsal kimlik ve marka tasarımı müşteri tarafından sağlanacaktır.',
        'Özel üçüncü taraf ERP/muhasebe sistemleriyle çift yönlü entegrasyon v1 kapsamı dışındadır.',
        'Teklif onayından sonra talep edilecek ek özellikler saatlik 1.500 ₺ olarak ayrıca faturalandırılır.',
      ],
    };
  } else {
    return {
      projectTitle: prompt.length > 50 ? `${prompt.slice(0, 47)}...` : prompt || 'Custom B2B Web Platform & Integration',
      projectOverview: 'Production-ready Next.js 14 architecture with Tailwind CSS, Supabase PostgreSQL, and scalable API workflows.',
      currency,
      depositPercent: 50,
      items: [
        {
          title: 'Architecture & Database Design',
          description: 'PostgreSQL schema modeling, RLS security policies, and strict TypeScript definitions.',
          quantity: 1,
          unitPrice: Math.round(1200 * (currency === 'TRY' ? 35 : 1)),
          total: Math.round(1200 * (currency === 'TRY' ? 35 : 1)),
        },
        {
          title: 'Bilingual Frontend & Client Dashboard',
          description: 'Responsive dark theme, zero-leak i18n locale routing, and interactive UI components.',
          quantity: 1,
          unitPrice: Math.round(1800 * (currency === 'TRY' ? 35 : 1)),
          total: Math.round(1800 * (currency === 'TRY' ? 35 : 1)),
        },
        {
          title: 'Core Business Logic & Webhook Integrations',
          description: 'Transactional email, third-party API listeners, and AI processing pipelines.',
          quantity: 1,
          unitPrice: Math.round(1500 * (currency === 'TRY' ? 35 : 1)),
          total: Math.round(1500 * (currency === 'TRY' ? 35 : 1)),
        },
        {
          title: 'End-to-End Testing & Production Deployment',
          description: 'Automated test suite, environment drift auditing, and Vercel edge deployment.',
          quantity: 1,
          unitPrice: Math.round(800 * (currency === 'TRY' ? 35 : 1)),
          total: Math.round(800 * (currency === 'TRY' ? 35 : 1)),
        },
      ],
      outOfScopeItems: [
        'Native mobile applications (Swift/Kotlin) are not included; app is fully responsive web & PWA.',
        'Brand identity, typography, and marketing assets must be supplied by the client.',
        'Legacy enterprise ERP sync is outside Phase 1 scope.',
        'Additional features requested after signing are billed at standard agency hourly rates.',
      ],
    };
  }
}
