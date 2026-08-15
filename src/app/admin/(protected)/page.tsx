import Link from 'next/link';
import { prisma } from '@/lib/db';

export default async function AdminDashboardPage() {
  const [productsCount, categoriesCount, plansCount, unreadMessages] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.maintenancePlan.count(),
    prisma.contactMessage.count({ where: { isRead: false } }),
  ]);

  const cards = [
    { label: 'المنتجات', value: productsCount, href: '/admin/products' },
    { label: 'الأقسام', value: categoriesCount, href: '/admin/categories' },
    { label: 'باقات الصيانة', value: plansCount, href: '/admin/maintenance-plans' },
    { label: 'رسائل غير مقروءة', value: unreadMessages, href: '/admin/messages' },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-brand-navy">لوحة التحكم</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border border-brand-border bg-white p-6 transition-shadow hover:shadow-md"
          >
            <p className="text-sm text-brand-navy/60">{card.label}</p>
            <p className="mt-2 text-3xl font-bold text-brand-navy">{card.value}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
