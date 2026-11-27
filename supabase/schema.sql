-- ============================================================
-- ScopeLock — PostgreSQL Veritabanı Şeması & RLS Güvenliği (%100 Idempotent)
-- ============================================================

-- Gerekli eklentiler
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFİLLER & AJANS BİLGİLERİ (Supabase Auth ile 1:1)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    agency_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    iban VARCHAR(64),
    payment_link TEXT,
    default_currency VARCHAR(8) DEFAULT 'TRY',
    tax_rate NUMERIC(5, 2) DEFAULT 20.0,
    terms_notice TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. TEKLİFLER & KAPSAM ANA TABLOSU
CREATE TABLE IF NOT EXISTS quotes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    client_name VARCHAR(255) NOT NULL,
    client_email VARCHAR(255) NOT NULL,
    client_company VARCHAR(255),
    project_title VARCHAR(255) NOT NULL,
    project_overview TEXT NOT NULL,
    currency VARCHAR(8) DEFAULT 'TRY',
    total_amount NUMERIC(12, 2) NOT NULL,
    deposit_percent INT DEFAULT 50,
    deposit_amount NUMERIC(12, 2) NOT NULL,
    status VARCHAR(32) DEFAULT 'draft', -- 'draft', 'sent', 'viewed', 'signed', 'rejected'
    public_token VARCHAR(64) UNIQUE NOT NULL,
    valid_until DATE NOT NULL,
    out_of_scope_items JSONB DEFAULT '[]'::jsonb,
    signed_at TIMESTAMP WITH TIME ZONE,
    signed_by VARCHAR(255),
    signature_data TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. TEKLİF KALEMLERİ & TESLİMATLAR
CREATE TABLE IF NOT EXISTS quote_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    quote_id UUID NOT NULL REFERENCES quotes(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    quantity INT DEFAULT 1,
    unit_price NUMERIC(12, 2) NOT NULL,
    total NUMERIC(12, 2) NOT NULL,
    category VARCHAR(64),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. TEŞHİS VE OLAY GÜNLÜĞÜ (Audit Log)
CREATE TABLE IF NOT EXISTS quote_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    quote_id UUID NOT NULL REFERENCES quotes(id) ON DELETE CASCADE,
    event_type VARCHAR(64) NOT NULL, -- 'created', 'sent', 'viewed', 'signed', 'downloaded'
    ip_address VARCHAR(64),
    user_agent TEXT,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ============================================================
-- İNDEKSLER (Performans Optimizasyonu)
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_quotes_profile_id ON quotes(profile_id);
CREATE INDEX IF NOT EXISTS idx_quotes_public_token ON quotes(public_token);
CREATE INDEX IF NOT EXISTS idx_quotes_status ON quotes(status);
CREATE INDEX IF NOT EXISTS idx_quote_items_quote_id ON quote_items(quote_id);
CREATE INDEX IF NOT EXISTS idx_quote_events_quote_id ON quote_events(quote_id);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLİTİKALARI (%100 Idempotent)
-- ============================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_events ENABLE ROW LEVEL SECURITY;

-- 1. Profiles Politikası
DROP POLICY IF EXISTS "Users can manage own agency profile" ON profiles;
CREATE POLICY "Users can manage own agency profile"
    ON profiles FOR ALL
    USING (auth.uid() = user_id);

-- 2. Quotes Politikası: Sahibi yönetir, dış istemciler public_token ile görüntüleyebilir ve imzalayabilir
DROP POLICY IF EXISTS "Users can manage own quotes" ON quotes;
CREATE POLICY "Users can manage own quotes"
    ON quotes FOR ALL
    USING (
        profile_id IN (
            SELECT id FROM profiles WHERE user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Public can view active quote by token" ON quotes;
CREATE POLICY "Public can view active quote by token"
    ON quotes FOR SELECT
    USING (public_token IS NOT NULL);

DROP POLICY IF EXISTS "Public can sign quote by token" ON quotes;
CREATE POLICY "Public can sign quote by token"
    ON quotes FOR UPDATE
    USING (public_token IS NOT NULL);

-- 3. Quote Items Politikası
DROP POLICY IF EXISTS "Users can manage own quote items" ON quote_items;
CREATE POLICY "Users can manage own quote items"
    ON quote_items FOR ALL
    USING (
        quote_id IN (
            SELECT q.id FROM quotes q
            JOIN profiles p ON q.profile_id = p.id
            WHERE p.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Public can view quote items of public quote" ON quote_items;
CREATE POLICY "Public can view quote items of public quote"
    ON quote_items FOR SELECT
    USING (
        quote_id IN (
            SELECT id FROM quotes WHERE public_token IS NOT NULL
        )
    );

-- 4. Quote Events Politikası
DROP POLICY IF EXISTS "Users can view quote events" ON quote_events;
CREATE POLICY "Users can view quote events"
    ON quote_events FOR SELECT
    USING (
        quote_id IN (
            SELECT q.id FROM quotes q
            JOIN profiles p ON q.profile_id = p.id
            WHERE p.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Public can record quote events" ON quote_events;
CREATE POLICY "Public can record quote events"
    ON quote_events FOR INSERT
    WITH CHECK (
        quote_id IN (
            SELECT id FROM quotes WHERE public_token IS NOT NULL
        )
    );
