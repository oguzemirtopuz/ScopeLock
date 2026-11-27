'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, Currency, QuoteStatus } from './types';

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof dictionary['tr'];
  formatAmount: (amount: number, currency: Currency) => string;
  formatDate: (dateStr: string) => string;
  getStatusBadge: (status: QuoteStatus) => { label: string; color: string };
}

export const dictionary = {
  tr: {
    common: {
      appName: 'ScopeLock',
      tagline: 'Ajanslar & Freelancerlar İçin Otonom Kapsam ve Teklif Motoru',
      loading: 'Yükleniyor...',
      save: 'Kaydet',
      cancel: 'İptal',
      delete: 'Sil',
      edit: 'Düzenle',
      create: 'Oluştur',
      back: 'Geri Dön',
      copy: 'Kopyala',
      copied: 'Kopyalandı!',
      status: 'Durum',
      actions: 'İşlemler',
      view: 'Görüntüle',
      download: 'İndir',
      share: 'Paylaş',
      tr: 'Türkçe',
      en: 'English',
      demoMode: 'Demo Modu Aktif',
      poweredBy: 'Oğuz Emir Topuz Mimarisi ile Geliştirildi',
    },
    nav: {
      dashboard: 'Genel Bakış',
      quotes: 'Teklifler',
      newQuote: 'Yeni Teklif & Kapsam',
      settings: 'Ajans Ayarları',
      simulator: 'Canlı Simülatör',
      login: 'Giriş Yap',
      logout: 'Çıkış',
      openApp: 'Panele Git',
      demoLogin: '1-Tıkla Demo Giriş',
    },
    landing: {
      badge: 'B2B AJANSLAR İÇİN SCOPE CREEP KALKANI',
      heroTitle1: 'Kimsenin Okumadığı',
      heroTitle2: '15 Sayfalık PDF Teklifleri',
      heroTitle3: 'Tarihe Gömün.',
      heroSubtitle:
        'ScopeLock, müşterinizin iş tanımını saniyeler içinde kalem kalem fiyatlandırır, "Fiyata Dahil Olmayanlar" kalkanıyla sınırları kilitler ve 1 tıkla imzalatıp peşinatı almanızı sağlar.',
      ctaPrimary: 'Ücretsiz Teklif Oluştur',
      ctaSecondary: 'Canlı Simülatörü Dene',
      stat1Val: '< 60 sn',
      stat1Label: 'Teklif Hazırlama Süresi',
      stat2Val: '%0',
      stat2Label: 'Scope Creep (Kapsam Aşımı)',
      stat3Val: '%82',
      stat3Label: 'Ortalama İmzalama Oranı',
      featuresTitle: 'Neden Geleneksel Teklifler Para Kaybettirir?',
      featuresSubtitle:
        'Hantal PDF dosyaları müşteri tarafından ertelenir ve iş bittiğinde "Hani bu da dahildi?" tartışmaları başlar.',
      feature1Title: 'Gemini 1.5 Flash AI Motoru',
      feature1Desc:
        'Tek cümlelik iş özetinden ("Next.js web sitesi, auth ve Stripe") profesyonel iş kırılımı ve saat/fiyat matrisi çıkarır.',
      feature2Title: 'Scope Creep Kalkanı',
      feature2Desc:
        'Teklifin en altına belirgin bir "Bu Fiyata Dahil Olmayanlar" maddesi ekleyerek bedava iş yapma riskinizi sıfırlar.',
      feature3Title: 'Canlı Müşteri Onay Portalı',
      feature3Desc:
        'Müşteri linki mobilden açar, kalemleri inceler ve tek tıkla dijital imza atarak sözleşmeyi resmileştirir.',
      feature4Title: 'Otomatik Peşinat Tetikleyici',
      feature4Desc:
        'İmzalandığı an IBAN veya ödeme bağlantısını ekranda belirterek işe başlamadan önce peşinatı güvenceye alır.',
      howItWorksTitle: '3 Adımda Otonom Kapsam Yönetimi',
      howStep1Title: '1. İş Tanımını Yazın',
      howStep1Desc: 'Müşterinin istediği projeyi doğal dilde girin, AI anında kalemleri ve fiyatı belirlesin.',
      howStep2Title: '2. Kapsamı & Fiyatı Kilitleyin',
      howStep2Desc: 'Fiyata dahil olan ve olmayan şartları düzenleyin, interaktif teklif linkini tek tıkla oluşturun.',
      howStep3Title: '3. İmzayı ve Peşinatı Alın',
      howStep3Desc: 'Müşteri canlı sayfada incelesin, dijital imzasını atsın ve panelinize anında onay bildirimi düşsün.',
      pricingTitle: 'Basit ve Şeffaf Fiyatlandırma',
      pricingFree: 'Başlangıç (Açık Kaynak)',
      pricingFreeDesc: 'Bireysel freelancerlar ve mikro ekipler için tamamen ücretsiz.',
      pricingPro: 'Pro Ajans',
      pricingProDesc: 'Gelişmiş analitik ve sınırsız özel domain teklifleri için.',
    },
    dashboard: {
      title: 'Teklif & Kapsam Kontrol Paneli',
      subtitle: 'Aktif tekliflerinizin durumunu, imza oranlarını ve bekleyen peşinatları takip edin.',
      totalQuotes: 'Toplam Teklif',
      activeVolume: 'Teklif Hacmi',
      signedRate: 'İmza & Onay Oranı',
      avgTurnaround: 'Ortalama Onay Süresi',
      recentQuotes: 'Son Hazırlanan Teklifler',
      quickNewQuote: 'Yeni Teklif Oluştur',
      noQuotesFound: 'Henüz bir teklif oluşturulmadı. İlk teklifinizi hazırlamak için butona tıklayın.',
    },
    quotes: {
      title: 'Tüm Teklifler',
      subtitle: 'Müşterilerinize ilettiğiniz tekliflerin güncel yaşam döngüsü.',
      searchPlaceholder: 'Müşteri, şirket veya proje ara...',
      filterStatus: 'Tüm Durumlar',
      client: 'Müşteri',
      project: 'Proje',
      amount: 'Toplam Tutar',
      deposit: 'Peşinat',
      validUntil: 'Geçerlilik',
      publicLink: 'Müşteri Linki',
      emptyTitle: 'Kayıtlı Teklif Bulunamadı',
      emptyDesc: 'Arama kriterlerinize uygun teklif yok veya henüz teklif eklemediniz.',
      viewLive: 'Portalı Aç',
      copyLink: 'Linki Kopyala',
    },
    newQuote: {
      title: 'AI ile Yeni Teklif & Kapsam Oluştur',
      subtitle: 'Müşterinizin projesini anlatın; Gemini AI kalemleri, fiyatları ve kapsam sınırlarını çıkarsın.',
      aiPromptLabel: 'Proje Açıklaması (Doğal Dil)',
      aiPromptPlaceholder: 'Örn: FinTech girişimi için Next.js 14, Tailwind ve Supabase ile auth, abonelik ve fatura takibi içeren MVP web platformu.',
      generateAiBtn: 'AI ile Kapsam & Fiyat Çıkar',
      generating: 'Kapsam Analiz Ediliyor...',
      manualDetails: 'Temel Bilgiler',
      clientName: 'Müşteri Ad Soyad',
      clientEmail: 'Müşteri E-posta',
      clientCompany: 'Şirket Adı',
      projectTitle: 'Proje Başlığı',
      projectOverview: 'Proje Özeti & Vizyonu',
      currency: 'Para Birimi',
      depositPercent: 'Peşinat Oranı (%)',
      validUntil: 'Teklif Son Geçerlilik Tarihi',
      itemsTitle: 'Proje Kalemleri & Teslimatlar',
      addItem: 'Yeni Kalem Ekle',
      itemTitle: 'Hizmet / Modül Adı',
      itemDesc: 'Kapsam Detayı',
      itemQty: 'Miktar',
      itemPrice: 'Birim Fiyat',
      itemTotal: 'Tutar',
      outOfScopeTitle: '🛡️ Scope Creep Kalkanı (Fiyata DAHİL OLMAYANLAR)',
      outOfScopeHelp: 'Müşterinin daha sonra bedava talep etmesini engelleyeceğiniz net sınırları belirtin.',
      addOutOfScopeItem: 'Hariç Tutulan Madde Ekle',
      outOfScopePlaceholder: 'Örn: Logo ve kurumsal kimlik tasarımı dahil değildir; müşteri sağlayacaktır.',
      saveDraft: 'Taslak Olarak Kaydet',
      publishAndSend: 'Teklifi Kilitle & Linki Al',
      successCreated: 'Teklif başarıyla oluşturuldu ve kapsam kilitlendi!',
    },
    quoteView: {
      publicBadge: 'RESMİ B2B HİZMET VE KAPSAM TEKLİFİ',
      preparedFor: 'Sayın',
      preparedBy: 'Hazırlayan Ajans',
      projectOverview: 'Proje Özeti ve Kapsamı',
      deliverablesTitle: 'Planlanan Teslimatlar & Modüller',
      outOfScopeTitle: '⚠️ Kapsam Dışı Bırakılan Maddeler (Bu Fiyata Dahil Değildir)',
      outOfScopeNotice: 'Aşağıdaki hizmetler işbu teklif kapsamına dahil değildir; ek talep halinde ayrı ücretlendirilir.',
      financialsTitle: 'Mali Tablo ve Ödeme Planı',
      subtotal: 'Ara Toplam',
      tax: 'KDV / Vergi',
      totalAmount: 'Toplam Tutar',
      depositDue: 'İşe Başlama Peşinatı',
      remainingDue: 'Teslimde Ödenecek Kalan Tutar',
      signSectionTitle: 'Dijital Onay ve Sözleşme Kabulü',
      signSectionDesc: 'Yukarıdaki teslimat kalemlerini ve kapsam dışı bırakılan şartları okudum, kabul ediyorum.',
      signerFullName: 'İmzalayan Yetkili Ad Soyad',
      signerTitle: 'Yetkili Unvanı (Örn: Kurucu / CTO)',
      agreeCheckbox: 'Hizmet şartlarını ve kapsam sınırlarını onaylıyorum.',
      signButton: 'Teklifi Onayla & İmzala',
      signing: 'İmza İşleniyor...',
      signedSuccessBadge: 'BU TEKLİF RESMİ OLARAK İMZALANMIŞ VE KİLİTLENMİŞTİR',
      signedDetails: 'İmza Zamanı',
      signedByLabel: 'İmzalayan',
      paymentDetailsTitle: 'Peşinat Ödeme Bilgileri',
      ibanLabel: 'Banka IBAN',
      payOnlineBtn: 'Online Peşinat Öde',
      printPdf: 'Yazdır / PDF Olarak Kaydet',
    },
    settings: {
      title: 'Ajans & Şirket Ayarları',
      subtitle: 'Tekliflerinizde yer alacak ajans bilgileri ve varsayılan finansal parametreler.',
      agencyName: 'Ajans / Şirket Adı',
      agencyEmail: 'Resmi E-posta',
      iban: 'Banka IBAN Numarası',
      paymentLink: 'Online Ödeme Bağlantısı (Stripe/PayTR)',
      defaultCurrency: 'Varsayılan Para Birimi',
      defaultTax: 'Varsayılan Vergi / KDV Oranı (%)',
      termsNotice: 'Genel Teklif Notu & Yasal Uyarı',
      saveBtn: 'Ayarları Güncelle',
      saveSuccess: 'Ayarlar başarıyla kaydedildi.',
    },
    simulator: {
      title: 'Canlı AI Kapsam Simülatörü',
      subtitle: 'Gemini 1.5 Flash motorunun farklı iş tanımlarından nasıl teklif ve kapsam kalkanı ürettiğini anında test edin.',
      samplePrompt1: 'Mobil uyumlu Next.js e-ticaret sitesi, 2 dil, Stripe ödeme ve admin paneli.',
      samplePrompt2: 'B2B SaaS için marka kimliği, UI/UX tasarımı ve Tailwind ile tasarım sistemi kodlaması.',
      samplePrompt3: 'Yapay zeka tabanlı müşteri destek botu ve WhatsApp Business API entegrasyonu.',
      runSimBtn: 'Simülatörü Çalıştır',
      simulating: 'AI Kapsam Üretiyor...',
      latencyLabel: 'Yanıt Süresi',
      tokenLabel: 'Simülasyon Durumu',
      resultTitle: 'Üretilen Yapılandırılmış Çıktı',
    },
  },
  en: {
    common: {
      appName: 'ScopeLock',
      tagline: 'Autonomous B2B Scope & Quote Engine for Agencies & Freelancers',
      loading: 'Loading...',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      create: 'Create',
      back: 'Go Back',
      copy: 'Copy',
      copied: 'Copied!',
      status: 'Status',
      actions: 'Actions',
      view: 'View',
      download: 'Download',
      share: 'Share',
      tr: 'Türkçe',
      en: 'English',
      demoMode: 'Demo Mode Active',
      poweredBy: 'Architected by Oğuz Emir Topuz',
    },
    nav: {
      dashboard: 'Overview',
      quotes: 'Proposals',
      newQuote: 'New Scope & Quote',
      settings: 'Agency Settings',
      simulator: 'Live Simulator',
      login: 'Sign In',
      logout: 'Sign Out',
      openApp: 'Go to Dashboard',
      demoLogin: '1-Click Demo Login',
    },
    landing: {
      badge: 'B2B SCOPE CREEP SHIELD FOR AGENCIES',
      heroTitle1: 'Say Goodbye to',
      heroTitle2: '15-Page Unread PDF Quotes',
      heroTitle3: 'Forever.',
      heroSubtitle:
        'ScopeLock turns natural language project specs into itemized deliverable pricing, locks scope with an "Out of Scope" shield, and collects digital signatures and deposits in 60 seconds.',
      ctaPrimary: 'Create Free Proposal',
      ctaSecondary: 'Try Live Simulator',
      stat1Val: '< 60s',
      stat1Label: 'Proposal Creation Time',
      stat2Val: '0%',
      stat2Label: 'Scope Creep Rate',
      stat3Val: '82%',
      stat3Label: 'Average Client Sign Rate',
      featuresTitle: 'Why Traditional Proposals Bleed Cash',
      featuresSubtitle:
        'Bloated PDF attachments get ignored for weeks, leading to endless "Was this feature included?" arguments later.',
      feature1Title: 'Gemini 1.5 Flash AI Engine',
      feature1Desc:
        'Turns simple prompts ("Next.js web app with auth & Stripe") into clean, itemized deliverables with accurate pricing.',
      feature2Title: 'Scope Creep Shield',
      feature2Desc:
        'Prominently lists "What is NOT Included" at the bottom of every proposal, eliminating unpaid scope creep.',
      feature3Title: 'Live Client Approval Portal',
      feature3Desc:
        'Clients open a sleek mobile-friendly link, review deliverables, and approve with a 1-click digital signature.',
      feature4Title: 'Automated Deposit Trigger',
      feature4Desc:
        'Instantly surfaces wire transfer IBAN or Stripe payment link upon signing, securing upfront deposits before kick-off.',
      howItWorksTitle: 'Autonomous Scope Management in 3 Steps',
      howStep1Title: '1. Describe the Project',
      howStep1Desc: 'Enter what the client needs in natural language; AI generates deliverables and pricing instantly.',
      howStep2Title: '2. Lock Scope & Deliverables',
      howStep2Desc: 'Fine-tune in-scope and out-of-scope boundaries, then generate your interactive proposal link.',
      howStep3Title: '3. Collect Signature & Deposit',
      howStep3Desc: 'Clients review, digitally sign on their phone, and trigger instant notification on your dashboard.',
      pricingTitle: 'Simple, Transparent Pricing',
      pricingFree: 'Starter (Open Source)',
      pricingFreeDesc: 'Completely free for solo freelancers and micro agencies.',
      pricingPro: 'Pro Agency',
      pricingProDesc: 'For teams needing advanced analytics and custom branded domains.',
    },
    dashboard: {
      title: 'Scope & Quote Dashboard',
      subtitle: 'Monitor active proposals, digital signature rates, and pending deposits in real-time.',
      totalQuotes: 'Total Proposals',
      activeVolume: 'Active Pipeline',
      signedRate: 'Acceptance Rate',
      avgTurnaround: 'Avg. Turnaround',
      recentQuotes: 'Recent Proposals',
      quickNewQuote: 'Create New Proposal',
      noQuotesFound: 'No proposals found yet. Click the button to create your first scope proposal.',
    },
    quotes: {
      title: 'All Proposals',
      subtitle: 'Lifecycle tracking for all proposals dispatched to your clients.',
      searchPlaceholder: 'Search client, company, or project title...',
      filterStatus: 'All Statuses',
      client: 'Client',
      project: 'Project',
      amount: 'Total Value',
      deposit: 'Deposit Due',
      validUntil: 'Valid Until',
      publicLink: 'Client Link',
      emptyTitle: 'No Proposals Found',
      emptyDesc: 'No proposals match your search criteria or none have been added yet.',
      viewLive: 'Open Portal',
      copyLink: 'Copy Link',
    },
    newQuote: {
      title: 'Generate Scope & Quote with AI',
      subtitle: 'Describe the project in plain words; Gemini AI will extract deliverables, pricing, and scope boundaries.',
      aiPromptLabel: 'Project Description (Natural Language)',
      aiPromptPlaceholder: 'e.g. Next.js 14 MVP web platform for a FinTech startup with Tailwind, Supabase auth, Stripe billing, and invoice chasing.',
      generateAiBtn: 'Extract Scope & Pricing with AI',
      generating: 'Analyzing Scope...',
      manualDetails: 'Core Details',
      clientName: 'Client Full Name',
      clientEmail: 'Client Email',
      clientCompany: 'Company Name',
      projectTitle: 'Project Title',
      projectOverview: 'Project Vision & Summary',
      currency: 'Currency',
      depositPercent: 'Upfront Deposit (%)',
      validUntil: 'Offer Expiration Date',
      itemsTitle: 'Project Deliverables & Line Items',
      addItem: 'Add Line Item',
      itemTitle: 'Service / Module Name',
      itemDesc: 'Deliverable Scope Detail',
      itemQty: 'Quantity',
      itemPrice: 'Unit Price',
      itemTotal: 'Total',
      outOfScopeTitle: '🛡️ Scope Creep Shield (Explicitly NOT Included)',
      outOfScopeHelp: 'List clear boundaries to prevent clients from requesting free scope later.',
      addOutOfScopeItem: 'Add Out-of-Scope Boundary',
      outOfScopePlaceholder: 'e.g. Logo & branding design is excluded; client must provide finalized SVG assets.',
      saveDraft: 'Save as Draft',
      publishAndSend: 'Lock Scope & Get Link',
      successCreated: 'Proposal successfully created and scope locked!',
    },
    quoteView: {
      publicBadge: 'OFFICIAL B2B SCOPE & SERVICES PROPOSAL',
      preparedFor: 'Prepared For',
      preparedBy: 'Prepared By',
      projectOverview: 'Project Summary & Scope',
      deliverablesTitle: 'Planned Deliverables & Specifications',
      outOfScopeTitle: '⚠️ Out-of-Scope Boundaries (Explicitly NOT Included)',
      outOfScopeNotice: 'The following services are not included in this proposal and will be billed separately if requested.',
      financialsTitle: 'Financial Overview & Payment Schedule',
      subtotal: 'Subtotal',
      tax: 'Tax / VAT',
      totalAmount: 'Total Project Value',
      depositDue: 'Initial Deposit Due Upon Signing',
      remainingDue: 'Balance Due Upon Final Delivery',
      signSectionTitle: 'Digital Approval & Agreement',
      signSectionDesc: 'I have reviewed and agree to the deliverables, timelines, and out-of-scope conditions listed above.',
      signerFullName: 'Authorized Signer Full Name',
      signerTitle: 'Job Title (e.g. Founder / CTO)',
      agreeCheckbox: 'I accept the project scope and terms of service.',
      signButton: 'Approve & Digitally Sign',
      signing: 'Signing...',
      signedSuccessBadge: 'THIS PROPOSAL HAS BEEN OFFICIALLY SIGNED AND LOCKED',
      signedDetails: 'Timestamp',
      signedByLabel: 'Signed By',
      paymentDetailsTitle: 'Deposit Payment Instructions',
      ibanLabel: 'Bank Wire IBAN',
      payOnlineBtn: 'Pay Deposit Online',
      printPdf: 'Print / Save as PDF',
    },
    settings: {
      title: 'Agency & Organization Settings',
      subtitle: 'Configure your company details, banking information, and default financial parameters.',
      agencyName: 'Agency / Studio Name',
      agencyEmail: 'Official Email',
      iban: 'Bank Wire IBAN',
      paymentLink: 'Online Checkout Link (Stripe/Wise)',
      defaultCurrency: 'Default Currency',
      defaultTax: 'Default Tax / VAT Rate (%)',
      termsNotice: 'Default Proposal Terms & Disclaimer',
      saveBtn: 'Save Settings',
      saveSuccess: 'Settings updated successfully.',
    },
    simulator: {
      title: 'Live AI Scope Simulator',
      subtitle: 'Test how the Gemini 1.5 Flash cognitive engine generates line items and scope boundaries from raw prompts.',
      samplePrompt1: 'Mobile-responsive Next.js e-commerce storefront, bilingual TR/EN, Stripe checkout, and admin dashboard.',
      samplePrompt2: 'Full brand identity, UI/UX wireframes in Figma, and frontend component system in Tailwind CSS for a B2B SaaS.',
      samplePrompt3: 'AI-driven customer support chatbot integration with WhatsApp Business API and automated ticketing.',
      runSimBtn: 'Run Simulator',
      simulating: 'AI Generating Scope...',
      latencyLabel: 'Latency',
      tokenLabel: 'Status',
      resultTitle: 'Structured JSON & Deliverables Preview',
    },
  },
};

const I18nContext = createContext<I18nContextType | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('tr');

  useEffect(() => {
    const saved = localStorage.getItem('scopelock_lang') as Language;
    if (saved === 'tr' || saved === 'en') {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('scopelock_lang', newLang);
  };

  const t = dictionary[lang];

  const formatAmount = (amount: number, currency: Currency): string => {
    const localeMap: Record<Currency, string> = {
      TRY: 'tr-TR',
      USD: 'en-US',
      EUR: 'de-DE',
    };
    return new Intl.NumberFormat(localeMap[currency] || (lang === 'tr' ? 'tr-TR' : 'en-US'), {
      style: 'currency',
      currency: currency || 'TRY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateStr: string): string => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusBadge = (status: QuoteStatus) => {
    switch (status) {
      case 'signed':
        return { label: lang === 'tr' ? 'İmzalandı' : 'Signed', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' };
      case 'viewed':
        return { label: lang === 'tr' ? 'Görüntülendi' : 'Viewed', color: 'bg-blue-500/10 text-blue-400 border-blue-500/30' };
      case 'sent':
        return { label: lang === 'tr' ? 'Gönderildi' : 'Sent', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
      case 'rejected':
        return { label: lang === 'tr' ? 'Reddedildi' : 'Rejected', color: 'bg-rose-500/10 text-rose-400 border-rose-500/30' };
      case 'draft':
      default:
        return { label: lang === 'tr' ? 'Taslak' : 'Draft', color: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/30' };
    }
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t, formatAmount, formatDate, getStatusBadge }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
