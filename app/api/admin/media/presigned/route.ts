import { NextRequest, NextResponse } from 'next/server';
import { createPresignedUploadUrl } from '@/lib/r2/client';

export async function POST(req: NextRequest) {
  try {
    const { filename, contentType, category } = await req.json();

    if (!filename || !contentType) {
      return NextResponse.json(
        { success: false, message: 'Filename and contentType are required' },
        { status: 400 }
      );
    }

    const cleanFilename = filename.toLowerCase().replace(/[^a-z0-9.-]/g, '_');
    const timestamp = Date.now();
    const key = `uploads/${category || 'media'}/${timestamp}-${cleanFilename}`;

    const presigned = await createPresignedUploadUrl(key, contentType);

    if (!presigned) {
      // Return simulated mock URL if R2 credentials are not yet set
      const mockPublicUrl = `/uploads/${cleanFilename}`;
      return NextResponse.json({
        success: true,
        uploadUrl: '',
        publicUrl: mockPublicUrl,
        key,
        isSimulated: true,
        message: 'R2 credentials not provided in .env.local; simulated URL generated.',
      });
    }

    return NextResponse.json({
      success: true,
      uploadUrl: presigned.uploadUrl,
      publicUrl: presigned.publicUrl,
      key: presigned.key,
    });
  } catch (err: any) {
    console.error('Presigned URL error:', err);
    return NextResponse.json(
      { success: false, message: err?.message || 'Error creating presigned URL' },
      { status: 500 }
    );
  }
}

