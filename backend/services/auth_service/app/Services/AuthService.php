<?php

namespace App\Services;

use App\Repositories\UserRepository;

class AuthService
{
    protected UserRepository $userRepository;

    public function __construct(UserRepository $userRepository, private ClerkService $clerkService
)
    {
        $this->userRepository = $userRepository;
    }

    /**
     * Create the user if they don't exist.
     */
    public function syncUser(array $claims)
    {
        $clerkId = $claims['sub'];

        $user = $this->userRepository->findByClerkId($clerkId);

        if (!$user) {

            $userData = [
                'clerk_id'  => $clerkId,
                'email'     => $claims['email'] ?? null,
                'first_name'=> $claims['given_name'] ?? null,
                'last_name' => $claims['family_name'] ?? null,
            ];

            $this->userRepository->create($userData);

            $user = $this->userRepository->findByClerkId($clerkId);
        }

        return $user;
    }

    public function getUserIdFromToken(string $token): string
    {
        $claims = $this->clerkService->verifyToken($token);

        return $this->getMe($claims);
    }


    /**
     * Return the authenticated user.
     */
    public function getMe(array $claims)
    {
        return $this->userRepository->findByClerkId($claims['sub']);
    }

    /**
     * Update the local user profile.
     */
    public function updateProfile(array $claims, array $data)
    {
        $allowed = [
            'first_name',
            'last_name',
            'phone',
            'date_of_birth',
            'gender'
        ];

        $updateData = [];

        foreach ($allowed as $field) {
            if (array_key_exists($field, $data)) {
                $updateData[$field] = $data[$field];
            }
        }

        $this->userRepository->update(
            $claims['sub'],
            $updateData
        );

        return $this->userRepository->findByClerkId(
            $claims['sub']
        );
    }

    /**
     * Delete the local account.
     */
    public function deleteAccount(array $claims)
    {
        $this->userRepository->deleteByClerkId(
            $claims['sub']
        );

        return [
            'success' => true,
            'message' => 'Account deleted successfully.'
        ];
    }
}