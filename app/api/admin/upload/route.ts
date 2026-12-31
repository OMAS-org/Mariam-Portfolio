import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/supabase/auth';
import { uploadPortfolioAsset, type AssetFolder } from '@/lib/supabase/storage';

const VALID_FOLDERS = new Set<AssetFolder>([
  'profile',
  'projects',
  'certificates',
  'documents',
  'branding',
  'logos',
  'other',
]);

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Expected multipart form data' }, { status: 400 });
  }

  const file = formData.get('file');
  const rawFolder = String(formData.get('folder') || 'other') as AssetFolder;
  const folder: AssetFolder = VALID_FOLDERS.has(rawFolder) ? rawFolder : 'other';

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Missing file upload' }, { status: 400 });
  }

  try {
    const result = await uploadPortfolioAsset(file, folder);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Upload failed';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
