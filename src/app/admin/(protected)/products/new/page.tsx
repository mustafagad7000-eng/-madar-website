import { prisma } from '@/lib/db';
import ProductForm from '@/components/admin/ProductForm';
import { createProduct } from '../actions';

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: 'asc' } });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-brand-navy">إضافة منتج جديد</h1>
      <ProductForm categories={categories} action={createProduct} />
    </div>
  );
}
