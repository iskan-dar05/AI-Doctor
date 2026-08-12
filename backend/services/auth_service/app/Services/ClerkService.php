<?php

namespace App\Services;

use Firebase\JWT\JWT;
use Firebase\JWT\JWK;
use Firebase\JWT\ExpiredException;
use Firebase\JWT\SignatureInvalidException;
use Firebase\JWT\BeforeValidException;
use Illuminate\Support\Facades\Http;

class ClerkService
{
    public function verifyToken(string $token): ?array
    {
        // Fetch the public keys from Clerk
        $response = Http::get(env('CLERK_JWKS_URL', 'https://singular-glider-15.clerk.accounts.dev/.well-known/jwks.json'));

        if ($response->failed()) {
            return null;
        }

        $jwks = $response->json();

        // Decode the token using the public keys
        try {
            $keys = JWK::parseKeySet($jwks);
            $decoded = JWT::decode($token, $keys);
            return (array) $decoded;
        } catch (ExpiredException $e) {
            // Token expired
            return response()->json([
                'message' => 'Token expired'
            ], 401);

        } catch (SignatureInvalidException $e) {
            // Invalid signature
            return response()->json([
                'message' => 'Invalid signature'
            ], 401);

        } catch (BeforeValidException $e) {
            // Token used before nbf/iat
            return response()->json([
                'message' => 'Token is not valid yet'
            ], 401);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'An error occurred while verifying the token'
            ], 500);
        }
    }
}


