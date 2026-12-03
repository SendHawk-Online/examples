<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Response;

class SendHawkWebhookController
{
    private const TOLERANCE_SECONDS = 300;

    public function __invoke(Request $request): Response
    {
        $rawBody = $request->getContent();
        $timestamp = (string) $request->header('X-SendHawk-Timestamp', '');
        $signature = (string) $request->header('X-SendHawk-Signature', '');

        abort_unless($this->isValidSignature($rawBody, $timestamp, $signature), 400);

        $event = json_decode($rawBody, true);
        // Answer within 5 seconds: dispatch a job and skip ids you have already processed.
        logger()->info('SendHawk.Online event', ['type' => $event['type'], 'messageId' => $event['data']['messageId'] ?? null]);

        return response()->noContent();
    }

    private function isValidSignature(string $rawBody, string $timestamp, string $signature): bool
    {
        $secret = (string) config('services.sendhawk.webhook_secret');
        // An empty secret must fail: anyone can compute a signature made with an empty key.
        if ($secret === '' || ! ctype_digit($timestamp) || ! str_starts_with($signature, 'sha256=')) {
            return false;
        }
        if (abs(time() - (int) $timestamp) > self::TOLERANCE_SECONDS) {
            return false;
        }

        $expected = hash_hmac('sha256', $timestamp.'.'.$rawBody, $secret);

        return hash_equals($expected, substr($signature, strlen('sha256=')));
    }
}
