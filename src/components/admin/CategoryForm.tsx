'use client';

import { useActionState } from 'react';
import Image from 'next/image';
import type { CategoryFormState } from '@/app/admin/(protected)/categories/actions';

type CategoryInitialData = {
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  imageUrl: string | null;
  sortOrder: number;
};

const initialState: CategoryFormState = {};

export default function CategoryForm({
  action,
  initialData,
}: {
  action: (prevState: CategoryFormState, formData: FormData) => Promise<CategoryFormState>;
  initialData?: CategoryInitialData;
}) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const fieldError = (field: string) => state.fieldErrors?.[field]?.[0];

  return (
    <form action={formAction} className="max-w-2xl space-y-6">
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
            rows={3}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">Description in English</label>
          <textarea
            name="descriptionEn"
            dir="ltr"
            defaultValue={initialData?.descriptionEn ?? ''}
            rows={3}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-brand-navy">ترتيب الظهور (رقم أصغر = أول)</label>
        <input
          type="number"
          name="sortOrder"
          defaultValue={initialData?.sortOrder ?? 0}
          className="w-32 rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-brand-navy">صورة القسم</label>
        {initialData?.imageUrl && (
          <div className="relative mb-2 h-20 w-20 overflow-hidden rounded-lg border border-brand-border">
            <Image src={initialData.imageUrl} alt="" fill sizes="80px" className="object-cover" />
          </div>
        )}
        <input
          type="file"
          name="image"
          accept="image/*"
          className="block w-full rounded-xl border border-dashed border-brand-border px-4 py-3 text-sm file:me-3 file:rounded-full file:border-0 file:bg-brand-navy file:px-4 file:py-2 file:text-white"
        />
      </div>

      {state.error && <p className="text-sm font-medium text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand-navy px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-navy-light disabled:opacity-60"
      >
        {pending ? 'جاري الحفظ...' : 'حفظ القسم'}
      </button>
    </form>
  );
}
