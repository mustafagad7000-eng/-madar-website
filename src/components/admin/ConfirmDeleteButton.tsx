'use client';

export default function ConfirmDeleteButton({
  action,
  confirmMessage = 'متأكد إنك عايز تحذف ده؟',
  label = 'حذف',
}: {
  action: () => Promise<void>;
  confirmMessage?: string;
  label?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmMessage)) e.preventDefault();
      }}
    >
      <button type="submit" className="text-sm font-medium text-red-600 hover:underline">
        {label}
      </button>
    </form>
  );
}
