import { prisma } from '@/lib/db';
import SettingsForm from '@/components/admin/SettingsForm';

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-brand-navy">إعدادات الموقع</h1>
      <SettingsForm initialData={settings} />
    </div>
  );
}
