'use client';

import { useActionState } from 'react';
import { updateSettings, type SettingsFormState } from '@/app/admin/(protected)/settings/actions';

type SettingsInitialData = {
  phone: string | null;
  whatsapp: string | null;
  addressAr: string | null;
  addressEn: string | null;
  facebookUrl: string | null;
  instagramUrl: string | null;
  email: string | null;
  heroTitleAr: string | null;
  heroTitleEn: string | null;
  heroSubtitleAr: string | null;
  heroSubtitleEn: string | null;
} | null;

const initialState: SettingsFormState = {};

export default function SettingsForm({ initialData }: { initialData: SettingsInitialData }) {
  const [state, formAction, pending] = useActionState(updateSettings, initialState);

  return (
    <form action={formAction} className="max-w-2xl space-y-8">
      <section>
        <h2 className="mb-3 font-semibold text-brand-navy">بيانات التواصل</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">رقم الهاتف</label>
            <input
              name="phone"
              dir="ltr"
              defaultValue={initialData?.phone ?? ''}
              placeholder="+20 100 000 0000"
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">رقم الواتساب</label>
            <input
              name="whatsapp"
              dir="ltr"
              defaultValue={initialData?.whatsapp ?? ''}
              placeholder="+20 100 000 0000"
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">البريد الإلكتروني</label>
            <input
              name="email"
              type="email"
              dir="ltr"
              defaultValue={initialData?.email ?? ''}
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">لينك فيسبوك</label>
            <input
              name="facebookUrl"
              dir="ltr"
              defaultValue={initialData?.facebookUrl ?? ''}
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">لينك انستجرام</label>
            <input
              name="instagramUrl"
              dir="ltr"
              defaultValue={initialData?.instagramUrl ?? ''}
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">العنوان بالعربي</label>
            <input
              name="addressAr"
              defaultValue={initialData?.addressAr ?? ''}
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">Address in English</label>
            <input
              name="addressEn"
              dir="ltr"
              defaultValue={initialData?.addressEn ?? ''}
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-3 font-semibold text-brand-navy">نص الصفحة الرئيسية</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">العنوان الرئيسي بالعربي</label>
            <input
              name="heroTitleAr"
              defaultValue={initialData?.heroTitleAr ?? ''}
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">Main Title in English</label>
            <input
              name="heroTitleEn"
              dir="ltr"
              defaultValue={initialData?.heroTitleEn ?? ''}
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">النص الفرعي بالعربي</label>
            <textarea
              name="heroSubtitleAr"
              defaultValue={initialData?.heroSubtitleAr ?? ''}
              rows={2}
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-navy">Subtitle in English</label>
            <textarea
              name="heroSubtitleEn"
              dir="ltr"
              defaultValue={initialData?.heroSubtitleEn ?? ''}
              rows={2}
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
        </div>
      </section>

      {state.success && <p className="text-sm font-medium text-green-600">تم حفظ الإعدادات بنجاح</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand-navy px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-navy-light disabled:opacity-60"
      >
        {pending ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
      </button>
    </form>
  );
}
