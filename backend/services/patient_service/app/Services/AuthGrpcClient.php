<?php
namespace App\Services;

use Auth\AuthServiceClient;
use Auth\GetUserFromTokenRequest;


class AuthGrpcClient
{
	private AuthServiceClient $client;


	public function __construct()
	{
		$this->client = new AuthServiceClient(
			config('services.auth.grpc_host'),
			[]
		);
	}

	public function getUserFromToken(string $token): string
	{
		$request = new GetUserFromTokenRequest();

        $request->setToken($token);

        [$response, $status] = $this->client
            ->GetUserFromToken($request)
            ->wait();

        if (!$status->isOk()) {
            throw new \RuntimeException(
                $status->getDetails()
            );
        }

        return $response->getUserId();
	}
}



