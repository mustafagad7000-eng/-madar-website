import CategoryForm from '@/components/admin/CategoryForm';
import { createCategory } from '../actions';

export default function NewCategoryPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-brand-navy">إضافة قسم جديد</h1>
      <CategoryForm action={createCategory} />
    </div>
  );
}
