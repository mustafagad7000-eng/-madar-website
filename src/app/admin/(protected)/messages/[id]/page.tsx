import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import ConfirmDeleteButton from '@/components/admin/ConfirmDeleteButton';
import { deleteMessage } from '../actions';

export default async function AdminMessageDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();

  // Plain DB write, not routed through the markMessageRead action — Server
  // Actions call revalidatePath, which isn't allowed during render.
  if (!message.isRead) {
    await prisma.contactMessage.update({ where: { id }, data: { isRead: true } });
    message.isRead = true;
  }

  return (
    <div className="max-w-2xl">
      <Link href="/admin/messages" className="mb-4 inline-block text-sm text-brand-sky hover:underline">
        ← الرجوع للرسائل
      </Link>

      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h1 className="mb-4 text-xl font-bold text-brand-navy">{message.subject || 'بدون موضوع'}</h1>
        <dl className="mb-6 grid gap-2 text-sm text-brand-navy/80 sm:grid-cols-2">
          <div>
            <dt className="font-medium text-brand-navy">الاسم</dt>
            <dd>{message.name}</dd>
          </div>
          {message.phone && (
            <div>
              <dt className="font-medium text-brand-navy">الهاتف</dt>
              <dd dir="ltr" className="text-end">{message.phone}</dd>
            </div>
          )}
          {message.email && (
            <div>
              <dt className="font-medium text-brand-navy">البريد الإلكتروني</dt>
              <dd dir="ltr" className="text-end">{message.email}</dd>
            </div>
          )}
          <div>
            <dt className="font-medium text-brand-navy">التاريخ</dt>
            <dd>
              {new Intl.DateTimeFormat('ar-EG', { dateStyle: 'medium', timeStyle: 'short', numberingSystem: 'latn' }).format(
                message.createdAt
              )}
            </dd>
          </div>
        </dl>
        <p className="mb-6 whitespace-pre-wrap leading-relaxed text-brand-navy">{message.message}</p>

        <ConfirmDeleteButton
          action={deleteMessage.bind(null, message.id)}
          confirmMessage="متأكد إنك عايز تحذف الرسالة دي؟"
          label="حذف الرسالة"
        />
      </div>
    </div>
  );
}
