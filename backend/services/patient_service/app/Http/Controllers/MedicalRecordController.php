<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\AuthGrpcClient;
use Illuminate\Support\Facades\DB;

class MedicalRecordController extends Controller
{
    public function __construct(private AuthGrpcClient $authGrpcClient) {}
    //GET    /patients/me/medical-records
    public function get_medical_records(Request $request)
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

        $medicalRecords = DB::table("medical_records")->where('patient_id', $patient->id)->get();

        return response()->json($medicalRecords);
    }


// GET    /patients/me/medical-records/{record_id}
    public function get_medical_record(Request $request, $record_id)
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

        $medicalRecord = DB::table("medical_records")->where('id', $record_id)->where('patient_id', $patient->id)->first();

        if (!$medicalRecord) {
            return response()->json(['message' => 'Medical record not found'], 404);
        }

        return response()->json($medicalRecord);
    }
// POST   /patients/me/medical-records
public function create_medical_record(Request $request)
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

        $data = $request->only(['doctor_agent_id', 'record_type', 'record_data']);

        $data['patient_id'] = $patient->id;

        DB::table("medical_records")->insert($data);

        return response()->json(['message' => 'Medical record created successfully']);
    }
// DELETE /patients/me/medical-records/{record_id}
public function delete_medical_record(Request $request, $record_id)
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

        $medicalRecord = DB::table("medical_records")->where('id', $record_id)->where('patient_id', $patient->id)->first();

        if (!$medicalRecord) {
            return response()->json(['message' => 'Medical record not found'], 404);
        }

        DB::table("medical_records")->where('id', $record_id)->delete();

        return response()->json(['message' => 'Medical record deleted successfully']);
    }
}
