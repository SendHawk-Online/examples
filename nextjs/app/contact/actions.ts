'use server'

import { sendEmail } from '@/lib/sendhawk'

export async function sendContactMessage(formData: FormData) {
  const visitor = String(formData.get('email') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(visitor) || !message) return

  await sendEmail({
    from: 'Acme website <website@yourdomain.com>',
    to: 'support@yourdomain.com',
    replyTo: visitor,
    subject: 'New message from the contact form',
    text: message
  })
}
