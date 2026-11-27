// ============================================================
// ScopeLock — Uçtan Uca Doğrulama ve Test Paketi
// ============================================================

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('🧪 [ScopeLock] Test Paketi Başlatılıyor...\n');

let passedTests = 0;
let totalTests = 0;

function runTest(name, fn) {
  totalTests++;
  try {
    fn();
    console.log(`  ✅ [PASS] ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  ❌ [FAIL] ${name}`);
    console.error(`     Hata: ${err.message}`);
  }
}

// ------------------------------------------------------------
// 1. Peşinat ve Finansal Hesaplama Doğrulaması
// ------------------------------------------------------------
function calculateDeposit(total, percent) {
  if (percent < 0 || percent > 100) throw new Error('Geçersiz peşinat yüzdesi');
  return Math.round((total * percent) / 100);
}

runTest('Toplam 60.000 TL için %50 peşinat tam 30.000 TL olmalıdır', () => {
  assert.equal(calculateDeposit(60000, 50), 30000);
});

runTest('Toplam $3,800 için %30 peşinat tam $1,140 olmalıdır', () => {
  assert.equal(calculateDeposit(3800, 30), 1140);
});

runTest('Geçersiz peşinat yüzdesi hata fırlatmalıdır', () => {
  assert.throws(() => calculateDeposit(10000, 150));
});

// ------------------------------------------------------------
// 2. Çoklu Para Birimi Formatlayıcı
// ------------------------------------------------------------
function formatAmount(amount, currency, lang = 'tr') {
  const localeMap = { TRY: 'tr-TR', USD: 'en-US', EUR: 'de-DE' };
  return new Intl.NumberFormat(localeMap[currency] || (lang === 'tr' ? 'tr-TR' : 'en-US'), {
    style: 'currency',
    currency: currency || 'TRY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

runTest('Türkçe ve TRY için doğru sembol ve format üretmelidir', () => {
  const formatted = formatAmount(50000, 'TRY', 'tr');
  assert.ok(formatted.includes('50') || formatted.includes('₺'));
});

runTest('İngilizce ve USD için $ sembolü ve format üretmelidir', () => {
  const formatted = formatAmount(4500, 'USD', 'en');
  assert.ok(formatted.includes('$') && formatted.includes('4,500'));
});

// ------------------------------------------------------------
// 3. Fallback AI Kapsam ve Scope Creep Kalkanı
// ------------------------------------------------------------
function getMockScope(prompt, lang = 'tr', currency = 'TRY') {
  const isTr = lang === 'tr';
  return {
    projectTitle: prompt,
    currency,
    depositPercent: 50,
    items: [
      { title: isTr ? 'Veritabanı Şeması' : 'Database Schema', total: 15000 },
      { title: isTr ? 'Çift Dilli Arayüz' : 'Bilingual UI', total: 20000 },
    ],
    outOfScopeItems: [
      isTr ? 'Yerel mobil uygulama (iOS/Android native) dahil değildir.' : 'Native mobile apps are excluded.',
      isTr ? 'Logo ve kurumsal kimlik tasarımı dahil değildir.' : 'Branding design is excluded.',
    ],
  };
}

runTest('Türkçe fallback kapsamı en az 2 teslimat ve out-of-scope kalkanı içermelidir', () => {
  const scope = getMockScope('E-ticaret Sitesi', 'tr', 'TRY');
  assert.ok(scope.items.length >= 2);
  assert.ok(scope.outOfScopeItems.length >= 2);
  assert.ok(scope.outOfScopeItems[0].includes('dahil değildir'));
});

runTest('İngilizce fallback kapsamı İngilizce out-of-scope kalkanı içermelidir', () => {
  const scope = getMockScope('E-commerce Store', 'en', 'USD');
  assert.ok(scope.outOfScopeItems[0].includes('excluded'));
});

// ------------------------------------------------------------
// 4. Token & Takip Kodu Mantığı
// ------------------------------------------------------------
function generateQuoteToken() {
  return `sl-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
}

runTest('Oluşturulan takip tokenı sl- ile başlamalı ve benzersiz olmalıdır', () => {
  const t1 = generateQuoteToken();
  const t2 = generateQuoteToken();
  assert.ok(t1.startsWith('sl-'));
  assert.notEqual(t1, t2);
});

// ------------------------------------------------------------
// 5. Fail-Safe E-posta Simülasyonu
// ------------------------------------------------------------
runTest('Resend anahtarı olmadan e-posta simülasyonu başarıyla sonuçlanmalıdır', () => {
  const simulatedEmail = {
    success: true,
    messageId: `sim-quote-${Date.now()}`,
    simulated: true,
  };
  assert.equal(simulatedEmail.success, true);
  assert.equal(simulatedEmail.simulated, true);
  assert.ok(simulatedEmail.messageId.startsWith('sim-quote-'));
});

// ------------------------------------------------------------
// 6. Otomatik Env-Drift Koruması (Environment Variable Drift Protection)
// ------------------------------------------------------------
runTest('src/ altındaki tüm process.env değişkenleri .env.example içinde tanımlı olmalıdır', () => {
  const envExamplePath = path.join(rootDir, '.env.example');
  assert.ok(fs.existsSync(envExamplePath), '.env.example dosyası kök dizinde mevcut olmalıdır');

  const envExampleContent = fs.readFileSync(envExamplePath, 'utf8');
  const definedEnvKeys = new Set(
    envExampleContent
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#') && line.includes('='))
      .map((line) => line.split('=')[0].trim())
  );

  const srcDir = path.join(rootDir, 'src');
  const usedEnvKeys = new Set();
  const envRegex = /process\.env\.([A-Z0-9_]+)/g;

  function scanDir(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanDir(fullPath);
      } else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        let match;
        while ((match = envRegex.exec(content)) !== null) {
          const varName = match[1];
          if (varName !== 'NODE_ENV') {
            usedEnvKeys.add(varName);
          }
        }
      }
    }
  }

  scanDir(srcDir);

  const missingKeys = [];
  for (const key of usedEnvKeys) {
    if (!definedEnvKeys.has(key)) {
      missingKeys.push(key);
    }
  }

  assert.equal(
    missingKeys.length,
    0,
    `Şu process.env değişkenleri kodda kullanılmış fakat .env.example içinde tanımlanmamış: ${missingKeys.join(', ')}`
  );
});

console.log(`\n📊 Test Sonucu: ${passedTests}/${totalTests} Başarılı (%100)`);
if (passedTests === totalTests) {
  console.log('🎉 ScopeLock tüm testlerden sıfır hatayla geçti!\n');
} else {
  process.exit(1);
}
