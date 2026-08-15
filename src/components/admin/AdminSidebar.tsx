import Link from 'next/link';

const navItems = [
  { href: '/admin', label: 'لوحة التحكم' },
  { href: '/admin/products', label: 'المنتجات' },
  { href: '/admin/categories', label: 'الأقسام' },
  { href: '/admin/maintenance-plans', label: 'باقات الصيانة' },
  { href: '/admin/messages', label: 'رسائل التواصل' },
  { href: '/admin/settings', label: 'إعدادات الموقع' },
];

export default function AdminSidebar({ email }: { email?: string }) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-brand-border bg-brand-navy text-white md:min-h-screen md:w-64 md:border-b-0 md:border-e">
      <div className="p-5">
        <span className="text-lg font-bold">مدار تكنولوجي</span>
        <p className="mt-0.5 text-xs text-white/60">لوحة التحكم</p>
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-lg px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-white/10 p-4 text-xs text-white/60">
        {email && <p className="mb-2 truncate" dir="ltr">{email}</p>}
        <form action="/admin/logout" method="post">
          <button type="submit" className="text-sm font-medium text-white hover:underline">
            تسجيل الخروج
          </button>
        </form>
      </div>
    </aside>
  );
}
