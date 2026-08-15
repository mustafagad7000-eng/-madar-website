'use client';

import { useActionState } from 'react';
import type { PlanFormState } from '@/app/admin/(protected)/maintenance-plans/actions';

type PlanInitialData = {
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  featuresAr: string;
  featuresEn: string;
  price: number | null;
  currency: string;
  periodAr: string | null;
  periodEn: string | null;
  sortOrder: number;
  isActive: boolean;
};

const initialState: PlanFormState = {};

export default function PlanForm({
  action,
  initialData,
}: {
  action: (prevState: PlanFormState, formData: FormData) => Promise<PlanFormState>;
  initialData?: PlanInitialData;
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
            rows={2}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">Description in English</label>
          <textarea
            name="descriptionEn"
            dir="ltr"
            defaultValue={initialData?.descriptionEn ?? ''}
            rows={2}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">
            الميزات بالعربي (سطر لكل ميزة)
          </label>
          <textarea
            name="featuresAr"
            defaultValue={initialData?.featuresAr}
            required
            rows={6}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
          {fieldError('featuresAr') && <p className="mt-1 text-sm text-red-600">{fieldError('featuresAr')}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">
            Features in English (one per line)
          </label>
          <textarea
            name="featuresEn"
            dir="ltr"
            defaultValue={initialData?.featuresEn}
            required
            rows={6}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
          {fieldError('featuresEn') && <p className="mt-1 text-sm text-red-600">{fieldError('featuresEn')}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">السعر</label>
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
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">الفترة بالعربي</label>
          <input
            name="periodAr"
            defaultValue={initialData?.periodAr ?? 'شهرياً'}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">Period in English</label>
          <input
            name="periodEn"
            dir="ltr"
            defaultValue={initialData?.periodEn ?? 'Monthly'}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-navy">ترتيب الظهور</label>
          <input
            type="number"
            name="sortOrder"
            defaultValue={initialData?.sortOrder ?? 0}
            className="w-32 rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
        <label className="mt-6 flex items-center gap-2 text-sm font-medium text-brand-navy">
          <input type="checkbox" name="isActive" defaultChecked={initialData?.isActive ?? true} />
          ظاهرة في الموقع
        </label>
      </div>

      {state.error && <p className="text-sm font-medium text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand-navy px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-navy-light disabled:opacity-60"
      >
        {pending ? 'جاري الحفظ...' : 'حفظ الباقة'}
      </button>
    </form>
  );
}
