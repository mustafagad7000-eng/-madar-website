'use client';

import { useActionState } from 'react';
import ImageUploader from './ImageUploader';
import type { ProductFormState } from '@/app/admin/(protected)/products/actions';

type Category = { id: string; nameAr: string; nameEn: string };

type ProductInitialData = {
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  categoryId: string;
  price: number | null;
  currency: string;
  condition: 'NEW' | 'IMPORTED_USED' | null;
  featured: boolean;
  isActive: boolean;
  facebookLink: string | null;
  images: { id: string; url: string }[];
};

const initialState: ProductFormState = {};

export default function ProductForm({
  categories,
  action,
  initialData,
}: {
  categories: Category[];
  action: (prevState: ProductFormState, formData: FormData) => Promise<ProductFormState>;
  initialData?: ProductInitialData;
}) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const fieldError = (field: string) => state.fieldErrors?.[field]?.[0];

  return (
    <form action={formAction} className="max-w-3xl space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">الاسم بالعربي</label>
          <input
            name="nameAr"
            defaultValue={initialData?.nameAr}
            required
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
          {fieldError('nameAr') && <p className="mt-1 text-sm text-red-600">{fieldError('nameAr')}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">Name in English</label>
          <input
            name="nameEn"
            dir="ltr"
            defaultValue={initialData?.nameEn}
            required
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
          {fieldError('nameEn') && <p className="mt-1 text-sm text-red-600">{fieldError('nameEn')}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-brand-navy">
          الرابط (slug) — حروف إنجليزية وأرقام وشرطة فقط
        </label>
        <input
          name="slug"
          dir="ltr"
          defaultValue={initialData?.slug}
          required
          pattern="[a-z0-9\-]+"
          className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
        />
        {fieldError('slug') && <p className="mt-1 text-sm text-red-600">{fieldError('slug')}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">الوصف بالعربي</label>
          <textarea
            name="descriptionAr"
            defaultValue={initialData?.descriptionAr ?? ''}
            rows={4}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">Description in English</label>
          <textarea
            name="descriptionEn"
            dir="ltr"
            defaultValue={initialData?.descriptionEn ?? ''}
            rows={4}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">القسم</label>
          <select
            name="categoryId"
            defaultValue={initialData?.categoryId ?? ''}
            required
            className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 outline-none focus:border-brand-sky"
          >
            <option value="" disabled>
              اختر قسم
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nameAr}
              </option>
            ))}
          </select>
          {fieldError('categoryId') && <p className="mt-1 text-sm text-red-600">{fieldError('categoryId')}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">السعر (اتركه فاضي لـ&quot;تواصل للسعر&quot;)</label>
          <input
            type="number"
            name="price"
            min="0"
            step="0.01"
            defaultValue={initialData?.price ?? ''}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">العملة</label>
          <input
            name="currency"
            defaultValue={initialData?.currency ?? 'EGP'}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">الحالة (للاب توبات غالباً)</label>
          <select
            name="condition"
            defaultValue={initialData?.condition ?? ''}
            className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 outline-none focus:border-brand-sky"
          >
            <option value="">بدون تحديد</option>
            <option value="NEW">جديد</option>
            <option value="IMPORTED_USED">مستورد</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">
            لينك فيسبوك (لو عايز زرار &quot;التفاصيل على فيسبوك&quot;)
          </label>
          <input
            name="facebookLink"
            dir="ltr"
            defaultValue={initialData?.facebookLink ?? ''}
            placeholder="https://www.facebook.com/..."
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
          {fieldError('facebookLink') && (
            <p className="mt-1 text-sm text-red-600">{fieldError('facebookLink')}</p>
          )}
        </div>
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm font-medium text-brand-navy">
          <input type="checkbox" name="featured" defaultChecked={initialData?.featured ?? false} />
          منتج مميز
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-brand-navy">
          <input type="checkbox" name="isActive" defaultChecked={initialData?.isActive ?? true} />
          ظاهر في الموقع
        </label>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-brand-navy">صور المنتج</label>
        <ImageUploader existingImages={initialData?.images} />
      </div>

      {state.error && <p className="text-sm font-medium text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand-navy px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-navy-light disabled:opacity-60"
      >
        {pending ? 'جاري الحفظ...' : 'حفظ المنتج'}
      </button>
    </form>
  );
}
