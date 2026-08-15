import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import PlanForm from '@/components/admin/PlanForm';
import { updatePlan } from '../../actions';

export default async function EditPlanPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const plan = await prisma.maintenancePlan.findUnique({ where: { id } });
  if (!plan) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-brand-navy">تعديل باقة صيانة</h1>
      <PlanForm action={updatePlan.bind(null, id)} initialData={plan} />
    </div>
  );
}
