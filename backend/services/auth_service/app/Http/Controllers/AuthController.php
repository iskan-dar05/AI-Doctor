<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\AuthService;

class AuthController extends Controller
{
    protected AuthService $authService;

    public function __construct(AuthService $authService)
    {
        $this->authService = $authService;
    }

    /**
     * Sync Clerk user with local database.
     */
    public function syncUser(Request $request)
    {
        $claims = $request->attributes->get('clerk');

        $user = $this->authService->syncUser($claims);

        return response()->json($user, 200);
    }

    /**
     * Get current authenticated user.
     */
    public function me(Request $request)
    {
        $claims = $request->attributes->get('clerk');

        $user = $this->authService->getMe($claims);

        return response()->json($user, 200);
    }

    /**
     * Update authenticated user's profile.
     */
    public function updateProfile(Request $request)
    {
        $claims = $request->attributes->get('clerk');

        $user = $this->authService->updateProfile(
            $claims,
            $request->all()
        );

        return response()->json($user, 200);
    }

    /**
     * Delete authenticated user's account.
     */
    public function deleteAccount(Request $request)
    {
        $claims = $request->attributes->get('clerk');

        $result = $this->authService->deleteAccount($claims);

        return response()->json($result, 200);
    }
}