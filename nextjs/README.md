# Next.js example

Files from the [Next.js guide](https://sendhawk.online/docs/nextjs). Copy them into a project
with the App Router (for example one made with `npx create-next-app@latest`), at the same paths.
If your project has a `src/` folder, put them under `src/`.

| File | What it does |
| --- | --- |
| `lib/sendhawk.ts` | `sendEmail()`: one call per email; throws with the API's status and message |
| `app/contact/actions.ts`, `app/contact/page.tsx` | A contact form that sends from a Server Action |
| `app/api/receipts/route.ts` | A Route Handler that sends a receipt with an `Idempotency-Key` |
| `app/api/webhooks/sendhawk/route.ts` | Receives webhooks and checks the signature |

Copy `.env.example` to `.env.local` and fill in your API key and the endpoint's signing secret.
