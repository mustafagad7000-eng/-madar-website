import Link from 'next/link';
import { prisma } from '@/lib/db';
import ConfirmDeleteButton from '@/components/admin/ConfirmDeleteButton';
import { deleteMessage } from './actions';

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-brand-navy">رسائل التواصل</h1>

      <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-brand-border bg-brand-surface text-brand-navy/70">
            <tr>
              <th className="p-3 text-start">الاسم</th>
              <th className="p-3 text-start">الموضوع</th>
              <th className="p-3 text-start">التاريخ</th>
              <th className="p-3 text-start">الحالة</th>
              <th className="p-3 text-start">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message.id} className="border-b border-brand-border last:border-0">
                <td className="p-3 font-medium text-brand-navy">{message.name}</td>
                <td className="p-3 text-brand-navy/70">{message.subject || '—'}</td>
                <td className="p-3 text-brand-navy/70">
                  {new Intl.DateTimeFormat('ar-EG', { dateStyle: 'medium', timeStyle: 'short', numberingSystem: 'latn' }).format(
                    message.createdAt
                  )}
                </td>
                <td className="p-3">
                  {message.isRead ? (
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                      مقروءة
                    </span>
                  ) : (
                    <span className="rounded-full bg-brand-sky/15 px-2.5 py-1 text-xs font-medium text-brand-sky">
                      جديدة
                    </span>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/messages/${message.id}`} className="text-sm font-medium text-brand-sky hover:underline">
                      عرض
                    </Link>
                    <ConfirmDeleteButton
                      action={deleteMessage.bind(null, message.id)}
                      confirmMessage="متأكد إنك عايز تحذف الرسالة دي؟"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {messages.length === 0 && <p className="p-6 text-center text-brand-navy/60">لا توجد رسائل بعد</p>}
      </div>
    </div>
  );
}
