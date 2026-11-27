export type Language = 'tr' | 'en';

export type Currency = 'TRY' | 'USD' | 'EUR';

export type QuoteStatus = 'draft' | 'sent' | 'viewed' | 'signed' | 'rejected';

export interface QuoteItem {
  id: string;
  quoteId?: string;
  title: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  category?: string;
}

export interface Quote {
  id: string;
  orgId?: string;
  clientName: string;
  clientEmail: string;
  clientCompany?: string;
  projectTitle: string;
  projectOverview: string;
  currency: Currency;
  totalAmount: number;
  depositPercent: number; // e.g. 50%
  depositAmount: number;
  status: QuoteStatus;
  publicToken: string;
  validUntil: string;
  outOfScopeItems: string[]; // Scope Creep Defense
  items: QuoteItem[];
  createdAt: string;
  signedAt?: string;
  signedBy?: string;
  signatureData?: string;
}

export interface AgencyProfile {
  id: string;
  name: string;
  email: string;
  iban?: string;
  paymentLink?: string;
  defaultCurrency: Currency;
  taxRate: number; // e.g. 20%
  termsNotice?: string;
}

export interface QuoteEvent {
  id: string;
  quoteId: string;
  eventType: 'created' | 'sent' | 'viewed' | 'signed' | 'downloaded';
  timestamp: string;
  metadata?: Record<string, string | number | boolean>;
}
