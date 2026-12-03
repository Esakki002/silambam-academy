import { NextResponse } from 'next/server';
import { testR2Connection } from '@/lib/r2/client';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  let supabaseStatus = {
    connected: false,
    message: 'Supabase credentials not configured in .env.local',
  };

  if (supabaseUrl && supabaseAnon) {
    try {
      const supabase = await createServerSupabaseClient();
      if (supabase) {
        const { error } = await supabase.from('site_settings').select('id').limit(1);
        if (!error) {
          supabaseStatus = {
            connected: true,
            message: 'Successfully queried Supabase database tables.',
          };
        } else {
          supabaseStatus = {
            connected: false,
            message: `Supabase query error: ${error.message}`,
          };
        }
      }
    } catch (e: any) {
      supabaseStatus = { connected: false, message: e.message };
    }
  }

  const r2Status = await testR2Connection();

  return NextResponse.json({
    supabase: supabaseStatus,
    r2: {
      connected: r2Status.success,
      message: r2Status.message,
    },
  });
}

