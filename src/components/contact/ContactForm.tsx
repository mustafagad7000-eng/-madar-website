'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { submitContactMessage, type ContactFormState } from '@/app/[locale]/contact/actions';

const initialState: ContactFormState = { status: 'idle' };

export default function ContactForm() {
  const t = useTranslations('Contact');
  const [state, formAction, pending] = useActionState(submitContactMessage, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {/* Honeypot — hidden from real users, bots tend to fill every field */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-brand-navy">
          {t('name')}
        </label>
        <input
          id="name"
          name="name"
          required
          className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
        />
        {state.fieldErrors?.name && (
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.name[0]}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-brand-navy">
            {t('phone')}
          </label>
          <input
            id="phone"
            name="phone"
            dir="ltr"
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-brand-navy">
            {t('email')}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            dir="ltr"
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
          />
          {state.fieldErrors?.email && (
            <p className="mt-1 text-sm text-red-600">{state.fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1 block text-sm font-medium text-brand-navy">
          {t('subject')}
        </label>
        <input
          id="subject"
          name="subject"
          className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-brand-navy">
          {t('message')}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full rounded-xl border border-brand-border px-4 py-2.5 outline-none focus:border-brand-sky"
        />
        {state.fieldErrors?.message && (
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.message[0]}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-navy-light disabled:opacity-60"
      >
        {pending ? t('sending') : t('send')}
      </button>

      {state.status === 'success' && <p className="text-sm font-medium text-green-600">{t('success')}</p>}
      {state.status === 'error' && !state.fieldErrors && (
        <p className="text-sm font-medium text-red-600">{t('error')}</p>
      )}
    </form>
  );
}
