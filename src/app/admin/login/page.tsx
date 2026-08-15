'use client';

import { useActionState } from 'react';
import Image from 'next/image';
import { login, type LoginFormState } from './actions';

const initialState: LoginFormState = {};

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <div dir="rtl" className="flex min-h-screen items-center justify-center bg-brand-surface px-4 font-sans">
      <div className="w-full max-w-sm rounded-2xl border border-brand-border bg-white p-8 shadow-sm">
        <div className="mb-6 flex justify-center">
          <Image
            src="/logo/madar-logo.jpeg"
            alt="Madar Technology"
            width={1080}
            height={400}
            className="h-10 w-auto object-contain"
          />
        </div>
        <h1 className="mb-6 text-center text-lg font-bold text-brand-navy">تسجيل الدخول للوحة التحكم</h1>

        <form action={formAction} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-brand-navy">
              البريد الإلكتروني
            </label>
            <input
              id="email"
              name="email"
              type="email"
              dir="ltr"
              required
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-brand-navy">
              كلمة السر
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
            />
          </div>

          {state.error && <p className="text-sm font-medium text-red-600">{state.error}</p>}

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-brand-navy py-2.5 font-semibold text-white transition-colors hover:bg-brand-navy-light disabled:opacity-60"
          >
            {pending ? 'جاري الدخول...' : 'دخول'}
          </button>
        </form>
      </div>
    </div>
  );
}
