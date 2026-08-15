import { z } from 'zod';

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : undefined));

export const loginSchema = z.object({
  email: z.string().trim().min(1, 'مطلوب / Required'),
  password: z.string().min(1, 'مطلوب / Required'),
});

export const categorySchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .regex(/^[a-z0-9-]+$/, 'slug: أحرف إنجليزية صغيرة وأرقام وشرطة فقط'),
  nameAr: z.string().trim().min(1, 'مطلوب'),
  nameEn: z.string().trim().min(1, 'Required'),
  descriptionAr: optionalText,
  descriptionEn: optionalText,
  imageUrl: optionalText,
  sortOrder: z.coerce.number().int().default(0),
});

export const productConditionEnum = z.enum(['NEW', 'IMPORTED_USED']);

export const productSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .regex(/^[a-z0-9-]+$/, 'slug: أحرف إنجليزية صغيرة وأرقام وشرطة فقط'),
  nameAr: z.string().trim().min(1, 'مطلوب'),
  nameEn: z.string().trim().min(1, 'Required'),
  descriptionAr: optionalText,
  descriptionEn: optionalText,
  categoryId: z.string().trim().min(1, 'اختر قسم'),
  price: z.coerce.number().positive().nullable().optional(),
  currency: z.string().trim().min(1).default('EGP'),
  condition: productConditionEnum.nullable().optional(),
  featured: z.coerce.boolean().default(false),
  isActive: z.coerce.boolean().default(true),
  facebookLink: z
    .union([z.string().trim().url('لينك غير صحيح'), z.literal('')])
    .optional()
    .transform((v) => (v ? v : undefined)),
});

export const maintenancePlanSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .regex(/^[a-z0-9-]+$/, 'slug: أحرف إنجليزية صغيرة وأرقام وشرطة فقط'),
  nameAr: z.string().trim().min(1, 'مطلوب'),
  nameEn: z.string().trim().min(1, 'Required'),
  descriptionAr: optionalText,
  descriptionEn: optionalText,
  featuresAr: z.string().trim().min(1, 'أدخل ميزة واحدة على الأقل'),
  featuresEn: z.string().trim().min(1, 'Enter at least one feature'),
  price: z.coerce.number().positive().nullable().optional(),
  currency: z.string().trim().min(1).default('EGP'),
  periodAr: optionalText,
  periodEn: optionalText,
  sortOrder: z.coerce.number().int().default(0),
  isActive: z.coerce.boolean().default(true),
});

export const settingsSchema = z.object({
  phone: optionalText,
  whatsapp: optionalText,
  addressAr: optionalText,
  addressEn: optionalText,
  facebookUrl: optionalText,
  instagramUrl: optionalText,
  email: optionalText,
  heroTitleAr: optionalText,
  heroTitleEn: optionalText,
  heroSubtitleAr: optionalText,
  heroSubtitleEn: optionalText,
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, 'الاسم قصير جدًا'),
  phone: optionalText,
  email: z
    .union([z.string().trim().email('إيميل غير صحيح'), z.literal('')])
    .optional()
    .transform((v) => (v ? v : undefined)),
  subject: optionalText,
  message: z.string().trim().min(5, 'الرسالة قصيرة جدًا'),
  // honeypot field — real users never fill this in
  website: z.string().max(0).optional(),
});
