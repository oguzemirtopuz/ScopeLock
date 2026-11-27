import { NextRequest, NextResponse } from 'next/server';
import { generateScopeWithGemini } from '@/lib/gemini';
import { Currency } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const prompt = body.prompt || '';
    const lang = body.lang === 'en' ? 'en' : 'tr';
    const currency = (body.currency || 'TRY') as Currency;

    if (!prompt.trim()) {
      return NextResponse.json({ success: false, error: 'Prompt is required' }, { status: 400 });
    }

    const scope = await generateScopeWithGemini(prompt, lang, currency);

    return NextResponse.json({ success: true, scope });
  } catch (error: any) {
    console.error('[/api/generate-quote Error]', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
