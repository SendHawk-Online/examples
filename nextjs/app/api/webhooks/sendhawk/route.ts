import crypto from 'node:crypto'

const TOLERANCE_SECONDS = 5 * 60

function isValidSignature(rawBody: string, timestamp: string | null, signature: string | null) {
  const secret = process.env.SENDHAWK_WEBHOOK_SECRET
  // An unset secret must fail: anyone can compute a signature made with an empty key.
  if (!secret) return false
  if (!timestamp || !/^\d+$/.test(timestamp) || !signature?.startsWith('sha256=')) return false
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > TOLERANCE_SECONDS) return false

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`)
    .digest()
  const received = Buffer.from(signature.slice('sha256='.length), 'hex')

  return received.length === expected.length && crypto.timingSafeEqual(received, expected)
}

export async function POST(request: Request) {
  const rawBody = await request.text()
  const valid = isValidSignature(
    rawBody,
    request.headers.get('X-SendHawk-Timestamp'),
    request.headers.get('X-SendHawk-Signature')
  )
  if (!valid) return new Response('Invalid signature', { status: 400 })

  const event = JSON.parse(rawBody)
  // Answer within 5 seconds: queue the event and skip ids you have already processed.
  console.log(event.type, event.data.messageId)
  return new Response(null, { status: 200 })
}
