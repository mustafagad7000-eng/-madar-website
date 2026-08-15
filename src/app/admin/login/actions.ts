'use server';

import { redirect } from 'next/navigation';
import { getAdminSession, verifyAdminCredentials } from '@/lib/auth';
import { loginSchema } from '@/lib/validation';

export interface LoginFormState {
  error?: string;
}

export async function login(_prevState: LoginFormState, formData: FormData): Promise<LoginFormState> {
  const parsed = loginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!parsed.success) {
    return { error: 'من فضلك ادخل البريد الإلكتروني وكلمة السر' };
  }

  const isValid = await verifyAdminCredentials(parsed.data.email, parsed.data.password);
  if (!isValid) {
    return { error: 'البريد الإلكتروني أو كلمة السر غير صحيحة' };
  }

  const session = await getAdminSession();
  session.isAdmin = true;
  session.email = parsed.data.email;
  await session.save();

  redirect('/admin');
}
