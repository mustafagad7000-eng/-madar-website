import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/db';
import ConfirmDeleteButton from '@/components/admin/ConfirmDeleteButton';
import { deleteCategory } from './actions';

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: 'asc' },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-navy">الأقسام</h1>
        <Link
          href="/admin/categories/new"
          className="rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy-light"
        >
          + إضافة قسم
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-brand-border bg-brand-surface text-brand-navy/70">
            <tr>
              <th className="p-3 text-start">الصورة</th>
              <th className="p-3 text-start">الاسم</th>
              <th className="p-3 text-start">عدد المنتجات</th>
              <th className="p-3 text-start">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="border-b border-brand-border last:border-0">
                <td className="p-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-brand-surface">
                    {category.imageUrl && (
                      <Image src={category.imageUrl} alt="" fill sizes="48px" className="object-cover" />
                    )}
                  </div>
                </td>
                <td className="p-3 font-medium text-brand-navy">{category.nameAr}</td>
                <td className="p-3 text-brand-navy/70">{category._count.products}</td>
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/admin/categories/${category.id}/edit`}
                      className="text-sm font-medium text-brand-sky hover:underline"
                    >
                      تعديل
                    </Link>
                    <ConfirmDeleteButton
                      action={deleteCategory.bind(null, category.id)}
                      confirmMessage={`متأكد إنك عايز تحذف قسم "${category.nameAr}"؟`}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
