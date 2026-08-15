import Image from 'next/image';
import { getTranslations } from 'next-intl/server';

export default async function AboutPage() {
  const t = await getTranslations('About');

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-3xl font-bold text-brand-navy md:text-4xl">{t('title')}</h1>

      <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-center">
        <div className="space-y-4 leading-relaxed text-brand-navy/80">
          <p>{t('text1')}</p>
          <p>{t('text2')}</p>
          <p>{t('text3')}</p>
        </div>
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-brand-surface">
          <Image
            src="/images/products/maintenance/technician-repairing-desktop-computer.jpg"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
