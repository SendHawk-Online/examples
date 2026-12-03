# SendHawk.Online examples

The code from the [SendHawk.Online](https://sendhawk.online) framework guides, one folder per
framework. Each folder holds exactly the files its guide shows; the guide explains every line.

| Folder | Guide | Tested with |
| --- | --- | --- |
| [nextjs](nextjs) | [Next.js](https://sendhawk.online/docs/nextjs) | Next.js 16 (App Router) |
| [express](express) | [Express](https://sendhawk.online/docs/express) | Express 5, Node.js 22 |
| [laravel](laravel) | [Laravel](https://sendhawk.online/docs/laravel) | Laravel 13, PHP 8.5 |

Each example sends email through `POST https://sendhawk.online/api/emails` with plain HTTP (no
SDK), uses an `Idempotency-Key` where a retry could send twice, and receives webhooks with the
`X-SendHawk-Signature` check, which also fails when the signing secret is unset.

The samples were run against a local stand-in for the API before publishing. To send for real
you need a [verified domain](https://sendhawk.online/docs/domains) and an
[API key](https://sendhawk.online/docs/authentication); the Free plan includes 3,000 emails a
month.

The docs are the source of truth: if a guide and this repository ever differ, follow the guide
and tell us at hello@sendhawk.online.

Moving from another provider? See [Migrate from Resend](https://sendhawk.online/docs/migrate-from-resend) and [Migrate from SendGrid](https://sendhawk.online/docs/migrate-from-sendgrid).
