import { sendEmail } from '@/lib/sendhawk'

export async function POST(request: Request) {
  const body = await request.json()
  const orderId = String(body.orderId ?? '')
  // Letters, digits, _ and - only: safe inside the HTML below and in an Idempotency-Key.
  if (!/^[\w-]{1,64}$/.test(orderId)) return new Response('Invalid orderId', { status: 400 })

  const sent = await sendEmail({
    from: 'Acme <billing@yourdomain.com>',
    to: body.email,
    subject: `Your receipt for order ${orderId}`,
    html: `<p>Thanks for your order <strong>${orderId}</strong>.</p>`,
    text: `Thanks for your order ${orderId}.`
  }, `receipt-${orderId}`)

  return Response.json({ id: sent.id })
}
