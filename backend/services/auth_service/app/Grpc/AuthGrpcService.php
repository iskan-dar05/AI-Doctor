<?php
namespace App\Grpc;


use App\Services\AuthService;
use Auth\GetUserFromTokenRequest;
use Auth\GetUserFromTokenResponse;

class AuthGrpcService
{
	public function __construct(
		private AuthService $authService
	) {}

	public function getUserFromToken(GetUserFromTokenRequest $request): GetUserFromTokenResponse
	{
		$userId = $this->authService->getUserIdFromToken(
			$request->getToken()
		);

		$response = new GetUserFromTokenResponse();

		$response->setUserId($userId);

		return $response;
	}
}