# ScopeLock 🛡️

> **Autonomous B2B Scope & Quote Engine for Agencies & Freelancers.**  
> Transform ambiguous client briefs into itemized deliverable pricing, lock scope boundaries with an AI-powered "Out of Scope" shield, and collect digital client signatures and deposits in under 60 seconds.

<p align="center">
  <img src="preview.gif" alt="ScopeLock 1080p Showcase Preview" width="850" style="border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,0.5);" />
</p>

<p align="center">
  <a href="https://github.com/oguzemirtopuz/ScopeLock/releases/tag/v1.0.0"><img src="https://img.shields.io/badge/release-v1.0.0-0284c7?style=flat-square" alt="Release v1.0.0"></a>
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js" alt="Next.js 14"></a>
  <a href="https://supabase.com"><img src="https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase" alt="Supabase"></a>
  <a href="https://ai.google.dev"><img src="https://img.shields.io/badge/Google%20Gemini-1.5%20Flash-4285F4?style=flat-square&logo=google" alt="Gemini AI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="MIT License"></a>
</p>

---

## ⚡ The 5-Minute Law: Why Scope Creep Kills Agencies

Unpaid scope creep is the #1 silent killer of digital agencies, dev shops, and freelance software engineers.

* **The Problem:** A client asks for a quote. You spend 4 hours designing an unread 15-page PDF proposal. Two weeks later, the client demands additional features, claiming: *"We assumed e-commerce and native mobile were included in the price."*
* **The Solution:** ScopeLock unbundles proposal creation into an interactive, 60-second public contract link (`/quote/[token]`) featuring an explicit **Scope Creep Shield (What is NOT Included)**. Clients review on desktop or mobile and authorize with a 1-click digital signature.

---

## 🚀 Key Architectural Features

| Feature | Engineering Standard | User Impact |
|---|---|---|
| **Cognitive Scope Engine** | Google Gemini 1.5 Flash (`@google/generative-ai`) | Converts raw natural language prompts into itemized tasks with estimated pricing. |
| **Scope Creep Shield** | Automated Out-of-Scope Isolation | Prominently highlights excluded features to prevent unpaid work. |
| **Interactive Client Portal** | Public Route (`/quote/[token]`) | Mobile-responsive proposal review with 1-click digital approval. |
| **Deposit Enforcer** | Wire & Payment Integration | Instantly reveals bank IBAN or Stripe links upon signing to secure upfront cash. |
| **Zero-Leak i18n** | Full Dual-Language Engine (`src/lib/i18n.tsx`) | Complete bilingual support (TR ₺ / EN $) without hardcoded string leakage. |
| **Idempotent Multi-Tenancy** | Supabase PostgreSQL + Strict RLS | Safe repeated migrations with `DROP POLICY IF EXISTS ... ON ...`. |
| **Fail-Safe Offline Mode** | Resilient Mock Fallbacks | Zero white-screen crashes if API keys are not supplied. |

---

## 🏗️ System Architecture & Workflow Pipeline

```
+-----------------------------------------------------------------------------------+
|                            SCOPELOCK B2B PIPELINE                                 |
+-----------------------------------------------------------------------------------+
                                          |
   1. INTAKE                              v
   +--------------------------------------------------------------------------------+
   | Client Request Brief (e.g., "Next.js B2B MVP with Auth & Stripe Billing")      |
   +--------------------------------------------------------------------------------+
                                          |
   2. COGNITIVE REASONING                 v
   +--------------------------------------------------------------------------------+
   | Google Gemini 1.5 Flash Parser -> Generates Line Items + Pricing Breakdown     |
   |                                -> Synthesizes "Out-of-Scope" Boundary Shield  |
   +--------------------------------------------------------------------------------+
                                          |
   3. DISPATCH & CLIENT PORTAL            v
   +--------------------------------------------------------------------------------+
   | Unique Public Token Generated (`/quote/[token]`) + Resend Email Dispatch       |
   +--------------------------------------------------------------------------------+
                                          |
   4. DIGITAL AUTHORIZATION               v
   +--------------------------------------------------------------------------------+
   | Client reviews on mobile/web -> Signs digitally -> Instant webhook trigger     |
   | Dashboard flips to "Signed" -> Upfront Deposit details unlocked                |
   +--------------------------------------------------------------------------------+
```

---

## 🛠️ Quick Start & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/oguzemirtopuz/ScopeLock.git
cd ScopeLock
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy the template and fill in optional API keys:
```bash
cp .env.example .env.local
```
*(ScopeLock operates with full demo fallback capabilities even without API keys)*.

### 4. Run the Test Suite
```bash
node scripts/test-scopelock.mjs
```

### 5. Launch the Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📊 Automated Verification & Drift Protection

ScopeLock enforces strict zero-drift code quality:
* **Automated Env-Drift Scan:** Regex scanner tests all `process.env` references across `src/` against `.env.example`.
* **TypeScript Strictness:** Strict interface typing on all deliverables and proposals.
* **100% Pass Rate:** 10/10 automated tests validating financial calculations, fallback outputs, and public tokens.

---

## 📄 License & Attribution

Designed and developed by **Oğuz Emir Topuz**.  
Distributed under the **MIT License**.
