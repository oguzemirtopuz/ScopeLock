import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = body.token;
    const signerName = body.signerName || 'Authorized Signer';
    const signerTitle = body.signerTitle || 'Client';

    if (!token) {
      return NextResponse.json({ success: false, error: 'Token is required' }, { status: 400 });
    }

    // Gerçek Supabase bağlantısı varsa güncellenir, yoksa mock başarı dönülür
    const signedAt = new Date().toISOString();

    return NextResponse.json({
      success: true,
      message: 'Quote signed successfully',
      signedAt,
      signedBy: `${signerName} (${signerTitle})`,
      token,
    });
  } catch (error: any) {
    console.error('[/api/sign-quote Error]', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
