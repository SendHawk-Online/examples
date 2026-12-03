# Express example

Files from the [Express guide](https://sendhawk.online/docs/express).

```bash
npm install
cp .env.example .env   # then fill in your API key and the webhook signing secret
npm start
```

| File | What it does |
| --- | --- |
| `sendhawk.js` | `sendEmail()`: one call per email; throws with the API's status and message |
| `server.js` | A route that sends a receipt with an `Idempotency-Key`, plus the webhook route (port 3000) |
| `webhook.js` | Checks the `X-SendHawk-Signature` header on the raw body |
