# Laravel example

Files from the [Laravel guide](https://sendhawk.online/docs/laravel). Copy the two classes into a
Laravel app at the same paths, add the two variables from `.env.example` to your `.env`, then
make the three small edits the guide shows:

- `config/services.php`: a `sendhawk` entry with `key` and `webhook_secret`;
- `routes/web.php`: `Route::post('/webhooks/sendhawk', SendHawkWebhookController::class);`
- `bootstrap/app.php`: exclude `webhooks/sendhawk` from request-forgery protection.

| File | What it does |
| --- | --- |
| `app/Services/SendHawk.php` | Sends email through the HTTP API (there is no SMTP or mail driver) |
| `app/Http/Controllers/SendHawkWebhookController.php` | Receives webhooks and checks the signature |
