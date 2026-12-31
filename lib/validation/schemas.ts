import { z } from 'zod';

export function isSafeUrl(value: string | null | undefined): boolean {
  if (!value || value.trim() === '') return true;
  const trimmed = value.trim();
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

const optionalSafeUrl = z
  .string()
  .trim()
  .max(500)
  .nullable()
  .optional()
  .refine((val) => isSafeUrl(val), {
    message: 'URL must start with https://, mailto:, or /',
  });

export const projectInputSchema = z.object({
  title: z.string().trim().min(1, 'Project title is required').max(140),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain lowercase letters, numbers, and hyphens only')
    .optional(),
  summary: z.string().trim().max(320).default(''),
  variant: z.enum(['featured', 'standard', 'archive']).default('standard'),
  category: z.string().trim().max(60).nullable().optional(),
  role: z.string().trim().max(80).nullable().optional(),
  year: z.string().trim().max(24).nullable().optional(),
  stack: z.array(z.string().trim().min(1).max(40)).max(16).default([]),
  image_url: optionalSafeUrl,
  image_alt: z.string().trim().max(200).nullable().optional(),
  repository_url: optionalSafeUrl,
  live_demo_url: optionalSafeUrl,
  external_url: optionalSafeUrl,
  download_url: optionalSafeUrl,
  download_label: z.string().trim().max(40).nullable().optional(),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(false),
  sort_order: z.number().int().min(0).max(9999).default(0),
});

export const certificateInputSchema = z.object({
  title: z.string().trim().min(1, 'Certificate title is required').max(160),
  issuer: z.string().trim().min(1, 'Issuer is required').max(120),
  category: z.string().trim().min(1).max(80).default('General'),
  issue_date: z.string().trim().max(40).nullable().optional(),
  description: z.string().trim().max(400).nullable().optional(),
  file_url: z.string().trim().min(1, 'File URL is required').refine((v) => isSafeUrl(v), 'Invalid file URL'),
  preview_url: optionalSafeUrl,
  verification_url: optionalSafeUrl,
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
  sort_order: z.number().int().min(0).max(9999).default(0),
});

export const frameTransformSchema = z.object({
  zoom: z.number().min(1).max(4),
  offsetX: z.number().min(-2000).max(2000),
  offsetY: z.number().min(-2000).max(2000),
});

export const imageFramingSchema = z.object({
  target_key: z.string().trim().min(1).max(100),
  image_url: z.string().trim().min(1).refine((v) => isSafeUrl(v), 'Invalid image URL'),
  frame_width: z.number().int().min(100).max(1600),
  frame_height: z.number().int().min(100).max(1600),
  mobile_frame_width: z.number().int().min(100).max(1000),
  mobile_frame_height: z.number().int().min(100).max(1000),
  desktop_transform: frameTransformSchema,
  mobile_transform: frameTransformSchema,
});

export const analyticsEventSchema = z.object({
  event_type: z.enum([
    'page_view',
    'section_view',
    'project_click',
    'social_click',
    'certificate_click',
  ]),
  path: z.string().trim().min(1).max(200).default('/'),
  section_id: z.string().trim().max(60).nullable().optional(),
  target_label: z.string().trim().max(120).nullable().optional(),
  project_id: z.string().uuid().nullable().optional(),
  device_type: z.enum(['desktop', 'tablet', 'mobile']).default('desktop'),
});

export const contentSectionSchema = z.object({
  section_key: z.enum([
    'general',
    'intro',
    'hero',
    'about',
    'skills',
    'certificates',
    'social_links',
    'timeline',
    'branding',
    'navigation',
    'seo',
    'footer',
  ]),
  data: z.record(z.string(), z.unknown()),
});
