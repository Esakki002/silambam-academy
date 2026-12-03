import { NextRequest, NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/validators/enquiry';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Zod Validation
    const validation = enquirySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = validation.data;

    // 2. Anti-spam honeypot check
    if (data.subjectHp && data.subjectHp.length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // 3. Save to Supabase enquiries table (if connected)
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error: dbError } = await supabase.from('enquiries').insert([
        {
          name: data.name,
          phone: data.phone,
          email: data.email,
          message: data.message,
          status: 'New',
        },
      ]);

      if (dbError) {
        console.warn('Supabase enquiry insert notice:', dbError.message);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Your message has been received. Our academy will contact you shortly.',
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error('Enquiry API error:', err);
    return NextResponse.json(
      { success: false, message: 'Server error processing enquiry.' },
      { status: 500 }
    );
  }
}

