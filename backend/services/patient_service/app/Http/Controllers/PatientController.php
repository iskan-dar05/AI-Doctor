<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\AuthGrpcClient;
use Illuminate\Support\Facades\DB;

class PatientController extends Controller
{
   
    public function __construct(private AuthGrpcClient $authGrpcClient) {}

    public function me(Request $request)
    {
        $token = $request->bearerToken();
        if (!$token) {
            return response()->json([
                'message' => 'Unauthenticated'
            ], 401);
        }

        $userId = $this->authGrpcClient->getUserFromToken($token);

        $patient = DB::table("patients")->where('user_id', $userId)->first();
        return $patient;

    }

    public function update(Request $request)
    {
        $token = $request->bearerToken();
        if (!$token) {
            return response()->json([
                'message' => 'Unauthenticated'
            ], 401);
        }

        $userId = $this->authGrpcClient->getUserFromToken($token);

        $patient = DB::table("patients")->where('user_id', $userId)->first();

        if (!$patient) {
            return response()->json(['message' => 'Patient not found'], 404);
        }

        $data = $request->only(['first_name', 'last_name', 'gender', 'phone_number', 'date_of_birth']); 

        DB::table("patients")->where('user_id', $userId)->update($data);

        return response()->json(['message' => 'Patient updated successfully']);
    }

    public function create(Request $request)
    {
        $token = $request->bearerToken();
        if (!$token) {
            return response()->json([
                'message' => 'Unauthenticated'
            ], 401);
        }

        $userId = $this->authGrpcClient->getUserFromToken($token);

        $data = $request->only(['first_name', 'last_name', 'gender', 'phone_number', 'date_of_birth']);

        DB::table("patients")->insert(array_merge($data, ['user_id' => $userId]));

        return response()->json(['message' => 'Patient created successfully']);
    }

    public function delete(Request $request)
    {
        $token = $request->bearerToken();
        if (!$token) {
            return response()->json([
                'message' => 'Unauthenticated'
            ], 401);
        }

        $userId = $this->authGrpcClient->getUserFromToken($token);

        DB::table("patients")->where('user_id', $userId)->delete();

        return response()->json(['message' => 'Patient deleted successfully']);
    }
}
