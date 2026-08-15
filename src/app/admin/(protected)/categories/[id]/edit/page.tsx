import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import CategoryForm from '@/components/admin/CategoryForm';
import { updateCategory } from '../../actions';

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-brand-navy">تعديل قسم</h1>
      <CategoryForm action={updateCategory.bind(null, id)} initialData={category} />
    </div>
  );
}
