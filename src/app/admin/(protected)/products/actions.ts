'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { productSchema } from '@/lib/validation';
import { saveUploadedImage } from '@/lib/upload';

function parseProductFormData(formData: FormData) {
  return productSchema.safeParse({
    slug: formData.get('slug'),
    nameAr: formData.get('nameAr'),
    nameEn: formData.get('nameEn'),
    descriptionAr: formData.get('descriptionAr'),
    descriptionEn: formData.get('descriptionEn'),
    categoryId: formData.get('categoryId'),
    price: formData.get('price') || null,
    currency: formData.get('currency') || 'EGP',
    condition: formData.get('condition') || null,
    featured: formData.get('featured') === 'on',
    isActive: formData.get('isActive') === 'on',
    facebookLink: formData.get('facebookLink'),
  });
}

async function saveNewImages(formData: FormData, productId: string, startSortOrder: number) {
  const files = formData.getAll('images').filter((f): f is File => f instanceof File && f.size > 0);
  let sortOrder = startSortOrder;
  for (const file of files) {
    const url = await saveUploadedImage(file);
    await prisma.productImage.create({ data: { productId, url, sortOrder: sortOrder++ } });
  }
}

export interface ProductFormState {
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function createProduct(_prevState: ProductFormState, formData: FormData): Promise<ProductFormState> {
  await requireAdmin();

  const parsed = parseProductFormData(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.product.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) {
    return { error: 'الرابط (slug) ده مستخدم بالفعل، اختار رابط تاني' };
  }

  const product = await prisma.product.create({ data: parsed.data });
  await saveNewImages(formData, product.id, 0);

  revalidatePath('/admin/products');
  revalidatePath('/[locale]/products', 'page');
  redirect('/admin/products');
}

export async function updateProduct(
  id: string,
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  await requireAdmin();

  const parsed = parseProductFormData(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.product.findUnique({ where: { slug: parsed.data.slug } });
  if (existing && existing.id !== id) {
    return { error: 'الرابط (slug) ده مستخدم بالفعل، اختار رابط تاني' };
  }

  const removeImageIds = formData.getAll('removeImageIds').map(String);
  if (removeImageIds.length > 0) {
    await prisma.productImage.deleteMany({ where: { id: { in: removeImageIds }, productId: id } });
  }

  const currentImageCount = await prisma.productImage.count({ where: { productId: id } });
  await saveNewImages(formData, id, currentImageCount);

  await prisma.product.update({ where: { id }, data: parsed.data });

  revalidatePath('/admin/products');
  revalidatePath('/[locale]/products', 'page');
  revalidatePath('/[locale]/products/[slug]', 'page');
  redirect('/admin/products');
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  await prisma.product.delete({ where: { id } });
  revalidatePath('/admin/products');
  revalidatePath('/[locale]/products', 'page');
}
