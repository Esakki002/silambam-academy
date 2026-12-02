import { NextRequest, NextResponse } from 'next/server';
import { deleteR2Object } from '@/lib/r2/client';

export async function POST(req: NextRequest) {
  try {
    const { key } = await req.json();
    if (!key) {
      return NextResponse.json({ success: false, message: 'Key is required' }, { status: 400 });
    }

    const deleted = await deleteR2Object(key);
    return NextResponse.json({ success: true, deleted });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

