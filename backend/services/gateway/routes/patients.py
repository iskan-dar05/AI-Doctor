from fastapi import APIRouter, Request, Response
import httpx


router = APIRouter()

PATIENT_SERVICE = "http://patient-service:8000/api"


async def forward_request(
    method: str,
    url: str,
    request: Request,
):
    """
    Forward the incoming request to the Patient Service.
    """

    body = await request.body()

    # Convert Headers object to a normal dict.
    # Host is removed because the destination service has its own host.
    headers = dict(request.headers)
    headers.pop("host", None)

    async with httpx.AsyncClient() as client:
        response = await client.request(
            method=method,
            url=url,
            headers=headers,
            content=body,
            params=request.query_params,
        )

    return Response(
        content=response.content,
        status_code=response.status_code,
        headers={
            key: value
            for key, value in response.headers.items()
            if key.lower() not in {
                "content-length",
                "transfer-encoding",
                "connection",
            }
        },
        media_type=response.headers.get("content-type"),
    )


# ============================================================
# PATIENTS
# ============================================================


# GET /patients
# Get all patients
@router.get("/patients")
async def get_patients(request: Request):
    return await forward_request(
        "GET",
        f"{PATIENT_SERVICE}/patients",
        request,
    )


# GET /patients/{patient_id}
# Get one patient
@router.get("/patients/{patient_id}")
async def get_patient(
    patient_id: str,
    request: Request,
):
    return await forward_request(
        "GET",
        f"{PATIENT_SERVICE}/patients/{patient_id}",
        request,
    )


# POST /patients
# Create patient
@router.post("/patients")
async def create_patient(request: Request):
    return await forward_request(
        "POST",
        f"{PATIENT_SERVICE}/patients",
        request,
    )


# PATCH /patients/{patient_id}
# Update patient
@router.patch("/patients/{patient_id}")
async def update_patient(
    patient_id: str,
    request: Request,
):
    return await forward_request(
        "PATCH",
        f"{PATIENT_SERVICE}/patients/{patient_id}",
        request,
    )


# DELETE /patients/{patient_id}
# Delete patient
@router.delete("/patients/{patient_id}")
async def delete_patient(
    patient_id: str,
    request: Request,
):
    return await forward_request(
        "DELETE",
        f"{PATIENT_SERVICE}/patients/{patient_id}",
        request,
    )


# ============================================================
# MEDICAL RECORDS
# ============================================================


# GET /patients/{patient_id}/medical-records
# Get patient's medical records
@router.get("/patients/{patient_id}/medical-records")
async def get_medical_records(
    patient_id: str,
    request: Request,
):
    return await forward_request(
        "GET",
        f"{PATIENT_SERVICE}/patients/{patient_id}/medical-records",
        request,
    )


# POST /patients/{patient_id}/medical-records
# Create medical record
@router.post("/patients/{patient_id}/medical-records")
async def create_medical_record(
    patient_id: str,
    request: Request,
):
    return await forward_request(
        "POST",
        f"{PATIENT_SERVICE}/patients/{patient_id}/medical-records",
        request,
    )


# GET /medical-records/{record_id}
# Get one medical record
@router.get("/medical-records/{record_id}")
async def get_medical_record(
    record_id: str,
    request: Request,
):
    return await forward_request(
        "GET",
        f"{PATIENT_SERVICE}/medical-records/{record_id}",
        request,
    )


# PATCH /medical-records/{record_id}
# Update medical record
@router.patch("/medical-records/{record_id}")
async def update_medical_record(
    record_id: str,
    request: Request,
):
    return await forward_request(
        "PATCH",
        f"{PATIENT_SERVICE}/medical-records/{record_id}",
        request,
    )


# DELETE /medical-records/{record_id}
# Delete medical record
@router.delete("/medical-records/{record_id}")
async def delete_medical_record(
    record_id: str,
    request: Request,
):
    return await forward_request(
        "DELETE",
        f"{PATIENT_SERVICE}/medical-records/{record_id}",
        request,
    )

