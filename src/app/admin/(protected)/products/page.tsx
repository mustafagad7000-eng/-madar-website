import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/db';
import ConfirmDeleteButton from '@/components/admin/ConfirmDeleteButton';
import { deleteProduct } from './actions';

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { images: { take: 1, orderBy: { sortOrder: 'asc' } }, category: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-navy">المنتجات</h1>
        <Link
          href="/admin/products/new"
          className="rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy-light"
        >
          + إضافة منتج
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-brand-border bg-brand-surface text-brand-navy/70">
            <tr>
              <th className="p-3 text-start">الصورة</th>
              <th className="p-3 text-start">الاسم</th>
              <th className="p-3 text-start">القسم</th>
              <th className="p-3 text-start">السعر</th>
              <th className="p-3 text-start">الحالة</th>
              <th className="p-3 text-start">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-brand-border last:border-0">
                <td className="p-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-brand-surface">
                    {product.images[0] && (
                      <Image src={product.images[0].url} alt="" fill sizes="48px" className="object-cover" />
                    )}
                  </div>
                </td>
                <td className="p-3 font-medium text-brand-navy">{product.nameAr}</td>
                <td className="p-3 text-brand-navy/70">{product.category.nameAr}</td>
                <td className="p-3 text-brand-navy/70">{product.price ?? 'تواصل للسعر'}</td>
                <td className="p-3">
                  {product.isActive ? (
                    <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                      ظاهر
                    </span>
                  ) : (
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                      مخفي
                    </span>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/products/${product.id}/edit`} className="text-sm font-medium text-brand-sky hover:underline">
                      تعديل
                    </Link>
                    <ConfirmDeleteButton
                      action={deleteProduct.bind(null, product.id)}
                      confirmMessage={`متأكد إنك عايز تحذف "${product.nameAr}"؟`}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && <p className="p-6 text-center text-brand-navy/60">لا توجد منتجات بعد</p>}
      </div>
    </div>
  );
}
