import Link from 'next/link';
import { prisma } from '@/lib/db';
import ConfirmDeleteButton from '@/components/admin/ConfirmDeleteButton';
import { deletePlan } from './actions';

export default async function AdminMaintenancePlansPage() {
  const plans = await prisma.maintenancePlan.findMany({ orderBy: { sortOrder: 'asc' } });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-navy">باقات الصيانة</h1>
        <Link
          href="/admin/maintenance-plans/new"
          className="rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy-light"
        >
          + إضافة باقة
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-brand-border bg-brand-surface text-brand-navy/70">
            <tr>
              <th className="p-3 text-start">الاسم</th>
              <th className="p-3 text-start">السعر</th>
              <th className="p-3 text-start">الحالة</th>
              <th className="p-3 text-start">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan) => (
              <tr key={plan.id} className="border-b border-brand-border last:border-0">
                <td className="p-3 font-medium text-brand-navy">{plan.nameAr}</td>
                <td className="p-3 text-brand-navy/70">
                  {plan.price != null ? `${plan.price} ${plan.currency} / ${plan.periodAr}` : 'تواصل للسعر'}
                </td>
                <td className="p-3">
                  {plan.isActive ? (
                    <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                      ظاهرة
                    </span>
                  ) : (
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                      مخفية
                    </span>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/admin/maintenance-plans/${plan.id}/edit`}
                      className="text-sm font-medium text-brand-sky hover:underline"
                    >
                      تعديل
                    </Link>
                    <ConfirmDeleteButton
                      action={deletePlan.bind(null, plan.id)}
                      confirmMessage={`متأكد إنك عايز تحذف باقة "${plan.nameAr}"؟`}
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
