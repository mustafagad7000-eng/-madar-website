'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { settingsSchema } from '@/lib/validation';

export interface SettingsFormState {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function updateSettings(
  _prevState: SettingsFormState,
  formData: FormData
): Promise<SettingsFormState> {
  await requireAdmin();

  const parsed = settingsSchema.safeParse({
    phone: formData.get('phone'),
    whatsapp: formData.get('whatsapp'),
    addressAr: formData.get('addressAr'),
    addressEn: formData.get('addressEn'),
    facebookUrl: formData.get('facebookUrl'),
    instagramUrl: formData.get('instagramUrl'),
    email: formData.get('email'),
    heroTitleAr: formData.get('heroTitleAr'),
    heroTitleEn: formData.get('heroTitleEn'),
    heroSubtitleAr: formData.get('heroSubtitleAr'),
    heroSubtitleEn: formData.get('heroSubtitleEn'),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    create: { id: 1, ...parsed.data },
    update: parsed.data,
  });

  revalidatePath('/[locale]', 'layout');
  return { success: true };
}
