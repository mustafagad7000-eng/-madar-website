'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { categorySchema } from '@/lib/validation';
import { saveUploadedImage } from '@/lib/upload';

function parseCategoryFormData(formData: FormData) {
  return categorySchema.safeParse({
    slug: formData.get('slug'),
    nameAr: formData.get('nameAr'),
    nameEn: formData.get('nameEn'),
    descriptionAr: formData.get('descriptionAr'),
    descriptionEn: formData.get('descriptionEn'),
    sortOrder: formData.get('sortOrder') || 0,
  });
}

export interface CategoryFormState {
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function createCategory(
  _prevState: CategoryFormState,
  formData: FormData
): Promise<CategoryFormState> {
  await requireAdmin();

  const parsed = parseCategoryFormData(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.category.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) {
    return { error: 'الرابط (slug) ده مستخدم بالفعل' };
  }

  const imageFile = formData.get('image');
  const imageUrl = imageFile instanceof File && imageFile.size > 0 ? await saveUploadedImage(imageFile) : undefined;

  await prisma.category.create({ data: { ...parsed.data, imageUrl } });

  revalidatePath('/admin/categories');
  revalidatePath('/[locale]', 'page');
  redirect('/admin/categories');
}

export async function updateCategory(
  id: string,
  _prevState: CategoryFormState,
  formData: FormData
): Promise<CategoryFormState> {
  await requireAdmin();

  const parsed = parseCategoryFormData(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.category.findUnique({ where: { slug: parsed.data.slug } });
  if (existing && existing.id !== id) {
    return { error: 'الرابط (slug) ده مستخدم بالفعل' };
  }

  const imageFile = formData.get('image');
  const imageUrl = imageFile instanceof File && imageFile.size > 0 ? await saveUploadedImage(imageFile) : undefined;

  await prisma.category.update({
    where: { id },
    data: { ...parsed.data, ...(imageUrl ? { imageUrl } : {}) },
  });

  revalidatePath('/admin/categories');
  revalidatePath('/[locale]', 'page');
  redirect('/admin/categories');
}

export async function deleteCategory(id: string) {
  await requireAdmin();
  const productCount = await prisma.product.count({ where: { categoryId: id } });
  if (productCount > 0) {
    throw new Error('لا يمكن حذف قسم يحتوي على منتجات، احذف المنتجات أولاً أو انقلها لقسم تاني');
  }
  await prisma.category.delete({ where: { id } });
  revalidatePath('/admin/categories');
}
