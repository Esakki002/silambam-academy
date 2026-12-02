import { S3Client, PutObjectCommand, DeleteObjectCommand, HeadBucketCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID;
const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID;
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY;
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME || 'team-j-media';
const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL;

export function getR2Client(): S3Client | null {
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) {
    return null;
  }

  return new S3Client({
    region: 'auto',
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: R2_ACCESS_KEY_ID,
      secretAccessKey: R2_SECRET_ACCESS_KEY,
    },
  });
}

// Generate a presigned PUT URL for browser uploads
export async function createPresignedUploadUrl(
  key: string,
  contentType: string,
  expiresInSeconds: number = 3600
): Promise<{ uploadUrl: string; publicUrl: string; key: string } | null> {
  const client = getR2Client();
  if (!client) {
    return null;
  }

  const command = new PutObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: key,
    ContentType: contentType,
  });

  const uploadUrl = await getSignedUrl(client, command, { expiresIn: expiresInSeconds });
  const publicUrl = R2_PUBLIC_URL
    ? `${R2_PUBLIC_URL.replace(/\/$/, '')}/${key}`
    : `https://${R2_BUCKET_NAME}.${R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${key}`;

  return { uploadUrl, publicUrl, key };
}

// Delete an object from R2 bucket
export async function deleteR2Object(key: string): Promise<boolean> {
  const client = getR2Client();
  if (!client) {
    return false;
  }

  const command = new DeleteObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: key,
  });

  await client.send(command);
  return true;
}

// Test R2 connection
export async function testR2Connection(): Promise<{ success: boolean; message: string }> {
  const client = getR2Client();
  if (!client) {
    return { success: false, message: 'Cloudflare R2 environment variables are missing.' };
  }

  try {
    const command = new HeadBucketCommand({ Bucket: R2_BUCKET_NAME });
    await client.send(command);
    return { success: true, message: `Successfully connected to R2 bucket "${R2_BUCKET_NAME}".` };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Failed to connect to R2 bucket.' };
  }
}

