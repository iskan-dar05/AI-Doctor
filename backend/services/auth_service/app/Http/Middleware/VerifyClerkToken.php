<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use App\Services\ClerkService;

class VerifyClerkToken
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        // Verify the token with Clerk
        $claims = app(ClerkService::class)->verifyToken($token);

        if (!$claims) {
            return response()->json([
                'message' => 'Invalid token'
            ], 401);
        }

        // Attach the user information to the request
        $request->attributes->add(['clerk' => $claims]);

        return $next($request);
    }
}
