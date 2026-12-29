import { createSupabaseServerClient } from './server';

export const PORTFOLIO_BUCKET = 'portfolio-assets';

const ALLOWED_MIME_TYPES = new Set([
  'image/webp',
  'image/png',
  'image/jpeg',
  'image/svg+xml',
  'application/pdf',
]);

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function sanitizeStorageFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export async function uploadPortfolioAsset(
  file: File,
  folder: 'profile' | 'projects' | 'documents' | 'logos' | 'other'
): Promise<{ path: string; publicUrl: string }> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error(`Unsupported file type: ${file.type || 'unknown'}`);
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('File exceeds the 10 MB maximum size limit.');
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const cleanName = sanitizeStorageFilename(file.name) || 'asset';
  const objectPath = `${folder}/${Date.now()}-${cleanName}`;

  const { error } = await supabase.storage
    .from(PORTFOLIO_BUCKET)
    .upload(objectPath, file, {
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    throw new Error(`Storage upload failed: ${error.message}`);
  }

  const { data } = supabase.storage.from(PORTFOLIO_BUCKET).getPublicUrl(objectPath);
  return {
    path: objectPath,
    publicUrl: data.publicUrl,
  };
}

export async function deletePortfolioAsset(objectPath: string): Promise<void> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { error } = await supabase.storage.from(PORTFOLIO_BUCKET).remove([objectPath]);
  if (error) {
    throw new Error(`Storage delete failed: ${error.message}`);
  }
}
