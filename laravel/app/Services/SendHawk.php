<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class SendHawk
{
    /**
     * @param  array<string, mixed>  $email  The body of POST /api/emails
     * @return array{id: string, status: string, providerMessageId: string}
     */
    public static function send(array $email, ?string $idempotencyKey = null): array
    {
        return Http::withToken(config('services.sendhawk.key'))
            ->withHeaders(array_filter(['Idempotency-Key' => $idempotencyKey]))
            ->acceptJson()
            ->timeout(30)
            ->post('https://sendhawk.online/api/emails', $email)
            ->throw()
            ->json();
    }
}
