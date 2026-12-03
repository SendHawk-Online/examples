export async function sendEmail(email, idempotencyKey) {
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
      // Not `status`: Express would answer your own client with it.
      apiStatus: response.status,
      retryAfter: Number(response.headers.get('Retry-After')) || null
    })
  }
  return result // { id, status, providerMessageId }
}
