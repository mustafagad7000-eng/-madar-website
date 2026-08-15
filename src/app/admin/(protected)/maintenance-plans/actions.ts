'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { maintenancePlanSchema } from '@/lib/validation';

function parsePlanFormData(formData: FormData) {
  return maintenancePlanSchema.safeParse({
    slug: formData.get('slug'),
    nameAr: formData.get('nameAr'),
    nameEn: formData.get('nameEn'),
    descriptionAr: formData.get('descriptionAr'),
    descriptionEn: formData.get('descriptionEn'),
    featuresAr: formData.get('featuresAr'),
    featuresEn: formData.get('featuresEn'),
    price: formData.get('price') || null,
    currency: formData.get('currency') || 'EGP',
    periodAr: formData.get('periodAr'),
    periodEn: formData.get('periodEn'),
    sortOrder: formData.get('sortOrder') || 0,
    isActive: formData.get('isActive') === 'on',
  });
}

export interface PlanFormState {
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function createPlan(_prevState: PlanFormState, formData: FormData): Promise<PlanFormState> {
  await requireAdmin();

  const parsed = parsePlanFormData(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.maintenancePlan.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) {
    return { error: 'الرابط (slug) ده مستخدم بالفعل' };
  }

  await prisma.maintenancePlan.create({ data: parsed.data });

  revalidatePath('/admin/maintenance-plans');
  revalidatePath('/[locale]/maintenance', 'page');
  redirect('/admin/maintenance-plans');
}

export async function updatePlan(
  id: string,
  _prevState: PlanFormState,
  formData: FormData
): Promise<PlanFormState> {
  await requireAdmin();

  const parsed = parsePlanFormData(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.maintenancePlan.findUnique({ where: { slug: parsed.data.slug } });
  if (existing && existing.id !== id) {
    return { error: 'الرابط (slug) ده مستخدم بالفعل' };
  }

  await prisma.maintenancePlan.update({ where: { id }, data: parsed.data });

  revalidatePath('/admin/maintenance-plans');
  revalidatePath('/[locale]/maintenance', 'page');
  redirect('/admin/maintenance-plans');
}

export async function deletePlan(id: string) {
  await requireAdmin();
  await prisma.maintenancePlan.delete({ where: { id } });
  revalidatePath('/admin/maintenance-plans');
  revalidatePath('/[locale]/maintenance', 'page');
}
