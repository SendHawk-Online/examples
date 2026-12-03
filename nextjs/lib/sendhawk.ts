export interface Email {
  from: string
  to: string | string[]
  cc?: string | string[]
  bcc?: string | string[]
  replyTo?: string
  subject?: string
  html?: string
  text?: string
  templateId?: string
  variables?: Record<string, string>
  headers?: Record<string, string>
  attachments?: { filename: string, content: string, contentType?: string, contentId?: string }[]
}

export interface SentEmail {
  id: string
  status: string
  providerMessageId: string
}

export async function sendEmail(email: Email, idempotencyKey?: string): Promise<SentEmail> {
  const response = await fetch('https://sendhawk.online/api/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.SENDHAWK_API_KEY}`,
      'Content-Type': 'application/json',
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {})
    },
    body: JSON.stringify(email),
    signal: AbortSignal.timeout(30_000)
  })

  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw Object.assign(new Error(`SendHawk.Online answered ${response.status}: ${result.message ?? response.statusText}`), {
      apiStatus: response.status,
      retryAfter: Number(response.headers.get('Retry-After')) || null
    })
  }
  return result as SentEmail
}
