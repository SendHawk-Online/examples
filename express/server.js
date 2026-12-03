import express from 'express'
import { sendEmail } from './sendhawk.js'
import { sendhawkWebhook } from './webhook.js'

const app = express()

// Before express.json(): this route reads the body exactly as it was signed.
app.post('/webhooks/sendhawk', express.raw({ type: 'application/json' }), sendhawkWebhook)

app.use(express.json())

app.post('/orders/:orderId/receipt', async (req, res) => {
  const { orderId } = req.params
  // Letters, digits, _ and - only: safe inside the HTML below and in an Idempotency-Key.
  if (!/^[\w-]{1,64}$/.test(orderId)) return res.sendStatus(400)

  const sent = await sendEmail({
    from: 'Acme <billing@yourdomain.com>',
    to: req.body?.email,
    subject: `Your receipt for order ${orderId}`,
    html: `<p>Thanks for your order <strong>${orderId}</strong>.</p>`,
    text: `Thanks for your order ${orderId}.`
  }, `receipt-${orderId}`)

  res.json({ id: sent.id })
})

app.listen(3000)
