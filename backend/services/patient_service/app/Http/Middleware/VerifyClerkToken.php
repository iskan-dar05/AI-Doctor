<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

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
        if(!token){
            return response()->json(['error'=>'Unauthorized'], 401);
        }
        // Verify the token ith clerk
        $claims = app(ClerkService::class)->verifyToken($token);


        if(!claims){
            return response()->json([
                'message' => 'Invalid Token'
            ], 401);
        }

        $request->attributes->add(['clerk' => $claims]);

        return $next($request);
    }
}
