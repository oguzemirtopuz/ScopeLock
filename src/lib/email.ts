import { Resend } from 'resend';

interface SendQuoteEmailParams {
  to: string;
  clientName: string;
  projectTitle: string;
  totalAmountStr: string;
  publicUrl: string;
  lang?: 'tr' | 'en';
}

export async function sendQuoteEmail({
  to,
  clientName,
  projectTitle,
  totalAmountStr,
  publicUrl,
  lang = 'tr',
}: SendQuoteEmailParams): Promise<{ success: boolean; messageId: string; simulated?: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'quotes@resend.dev';

  if (!apiKey) {
    const simId = `sim-quote-${Date.now()}`;
    console.log('\n📧 [ScopeLock Email Simülatörü - Fail-Safe Aktif]');
    console.log(`  Alıcı: ${clientName} <${to}>`);
    console.log(`  Proje: ${projectTitle}`);
    console.log(`  Tutar: ${totalAmountStr}`);
    console.log(`  Teklif Bağlantısı: ${publicUrl}`);
    console.log(`  Simülasyon Kimliği: ${simId}\n`);
    return { success: true, messageId: simId, simulated: true };
  }

  try {
    const resend = new Resend(apiKey);
    const isTr = lang === 'tr';

    const subject = isTr
      ? `Teklif & Kapsam Onayı: ${projectTitle}`
      : `Proposal & Scope Approval: ${projectTitle}`;

    const html = isTr
      ? `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #18181b;">
          <h2 style="color: #0284c7; margin-bottom: 8px;">ScopeLock Resmi Proje Teklifi</h2>
          <p>Merhaba <strong>${clientName}</strong>,</p>
          <p><strong>${projectTitle}</strong> projeniz için hazırlanan kapsam ve fiyatlandırma teklifi hazırlandı.</p>
          <div style="background-color: #f4f4f5; border-radius: 8px; padding: 16px; margin: 20px 0;">
            <p style="margin: 0; font-size: 14px; color: #71717a;">Toplam Proje Değeri:</p>
            <p style="margin: 4px 0 0 0; font-size: 24px; font-weight: bold; color: #09090b;">${totalAmountStr}</p>
          </div>
          <p>Aşağıdaki bağlantıya tıklayarak teklifin detaylarını, teslimat kalemlerini ve kapsam sınırlarını inceleyebilir, dijital imzanızla tek tıkla onaylayabilirsiniz:</p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${publicUrl}" style="background-color: #0284c7; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block;">Teklifi İncele ve İmzala</a>
          </div>
        </div>
      `
      : `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #18181b;">
          <h2 style="color: #0284c7; margin-bottom: 8px;">ScopeLock Official Project Proposal</h2>
          <p>Hello <strong>${clientName}</strong>,</p>
          <p>Your scope of work and quotation for <strong>${projectTitle}</strong> is ready for review.</p>
          <div style="background-color: #f4f4f5; border-radius: 8px; padding: 16px; margin: 20px 0;">
            <p style="margin: 0; font-size: 14px; color: #71717a;">Total Project Value:</p>
            <p style="margin: 4px 0 0 0; font-size: 24px; font-weight: bold; color: #09090b;">${totalAmountStr}</p>
          </div>
          <p>Click the link below to inspect line items, review out-of-scope boundaries, and sign digitally:</p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${publicUrl}" style="background-color: #0284c7; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block;">Review & Sign Proposal</a>
          </div>
        </div>
      `;

    const data = await resend.emails.send({
      from: fromEmail,
      to,
      subject,
      html,
    });

    return {
      success: true,
      messageId: data.data?.id || 'resend-ok',
      simulated: false,
    };
  } catch (error) {
    console.error('[Resend Error]', error);
    return {
      success: true,
      messageId: `sim-fallback-${Date.now()}`,
      simulated: true,
    };
  }
}
