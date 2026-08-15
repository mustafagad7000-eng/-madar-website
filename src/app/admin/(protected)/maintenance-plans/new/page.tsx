import PlanForm from '@/components/admin/PlanForm';
import { createPlan } from '../actions';

export default function NewPlanPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-brand-navy">إضافة باقة صيانة</h1>
      <PlanForm action={createPlan} />
    </div>
  );
}
