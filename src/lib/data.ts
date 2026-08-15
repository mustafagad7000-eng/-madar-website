import { prisma } from '@/lib/db';

export function getSiteSettings() {
  return prisma.siteSettings.findUnique({ where: { id: 1 } });
}

export function getCategories() {
  return prisma.category.findMany({ orderBy: { sortOrder: 'asc' } });
}

export function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({ where: { slug } });
}

export function getFeaturedProducts(take = 8) {
  return prisma.product.findMany({
    where: { isActive: true, featured: true },
    include: { images: { orderBy: { sortOrder: 'asc' }, take: 1 }, category: true },
    orderBy: { createdAt: 'desc' },
    take,
  });
}

export function getProducts(filters: { categorySlug?: string; condition?: 'NEW' | 'IMPORTED_USED' }) {
  return prisma.product.findMany({
    where: {
      isActive: true,
      condition: filters.condition,
      category: filters.categorySlug ? { slug: filters.categorySlug } : undefined,
    },
    include: { images: { orderBy: { sortOrder: 'asc' }, take: 1 }, category: true },
    orderBy: { createdAt: 'desc' },
  });
}

export function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: { images: { orderBy: { sortOrder: 'asc' } }, category: true },
  });
}

export function getRelatedProducts(categoryId: string, excludeProductId: string, take = 4) {
  return prisma.product.findMany({
    where: { categoryId, isActive: true, id: { not: excludeProductId } },
    include: { images: { orderBy: { sortOrder: 'asc' }, take: 1 } },
    take,
  });
}

export function getMaintenancePlans() {
  return prisma.maintenancePlan.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
  });
}
