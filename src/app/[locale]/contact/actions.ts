'use server';

import { prisma } from '@/lib/db';
import { contactMessageSchema } from '@/lib/validation';

export interface ContactFormState {
  status: 'idle' | 'success' | 'error';
  fieldErrors?: Record<string, string[]>;
}

export async function submitContactMessage(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const parsed = contactMessageSchema.safeParse({
    name: formData.get('name'),
    phone: formData.get('phone'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
    website: formData.get('website'),
  });

  if (!parsed.success) {
    return { status: 'error', fieldErrors: parsed.error.flatten().fieldErrors };
  }

  // Honeypot triggered — silently pretend success without writing anything.
  if (parsed.data.website) {
    return { status: 'success' };
  }

  await prisma.contactMessage.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
    },
  });

  return { status: 'success' };
}
