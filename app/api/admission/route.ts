import { NextRequest, NextResponse } from 'next/server';
import { admissionSchema } from '@/lib/validators/admission';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Zod Validation
    const validation = admissionSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = validation.data;

    // 2. Anti-spam honeypot check
    if (data.websiteUrl && data.websiteUrl.length > 0) {
      return NextResponse.json({ success: true, referenceId: 'SPAM-BLOCKED' }, { status: 200 });
    }

    // 3. Generate reference ID: TJ-2026-XXXX
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `TJ-${new Date().getFullYear()}-${randomSuffix}`;

    // 4. Save to Supabase admissions table (if connected)
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error: dbError } = await supabase.from('admissions').insert([
        {
          reference_id: referenceId,
          student_name: data.studentName,
          dob: data.dob,
          gender: data.gender,
          parent_name: data.parentName,
          parent_phone: data.parentPhone,
          parent_whatsapp: data.parentWhatsapp,
          parent_email: data.parentEmail,
          address: data.address,
          program_interest: data.programInterest,
          previous_experience: data.previousExperience || '',
          medical_notes: data.medicalNotes || '',
          hear_about_us: data.hearAboutUs || '',
          consent_agreed: data.consentAgreed,
          status: 'New',
        },
      ]);

      if (dbError) {
        console.warn('Supabase admissions insert notice:', dbError.message);
      }
    }

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message: 'Admission application received successfully.',
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error('Admission API error:', err);
    return NextResponse.json(
      { success: false, message: 'Server error processing admission.' },
      { status: 500 }
    );
  }
}

