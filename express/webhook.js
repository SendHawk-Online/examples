import crypto from 'node:crypto'

const TOLERANCE_SECONDS = 5 * 60

function isValidSignature(rawBody, timestamp, signature) {
  const secret = process.env.SENDHAWK_WEBHOOK_SECRET
  // An unset secret must fail: anyone can compute a signature made with an empty key.
  if (!secret || !Buffer.isBuffer(rawBody)) return false
  if (!/^\d+$/.test(timestamp ?? '') || !signature?.startsWith('sha256=')) return false
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > TOLERANCE_SECONDS) return false

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.`)
    .update(rawBody)
    .digest()
  const received = Buffer.from(signature.slice('sha256='.length), 'hex')

  return received.length === expected.length && crypto.timingSafeEqual(received, expected)
}

export function sendhawkWebhook(req, res) {
  const valid = isValidSignature(
    req.body,
    req.get('X-SendHawk-Timestamp'),
    req.get('X-SendHawk-Signature')
  )
  if (!valid) return res.sendStatus(400)

  const event = JSON.parse(req.body.toString('utf8'))
  // Answer within 5 seconds: queue the event and skip ids you have already processed.
  res.sendStatus(200)
  console.log(event.type, event.data.messageId)
}
