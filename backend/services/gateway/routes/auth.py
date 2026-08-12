from fastapi import APIRouter, Depends, Request
import httpx




router = APIRouter()


AUTH_SERVICE = "http://auth-service:8000/api"


@router.post("/sync-user")
async def sync_user_route(request: Request):
    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{AUTH_SERVICE}/auth/sync-user",
            headers=request.headers,
            content=await request.body()
        )

    return response.json()


@router.get("/me")
async def me_route(request: Request):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{AUTH_SERVICE}/auth/me",
            headers=request.headers
        )

    return response.json()


@router.put("/profile")
async def profile_route(request: Request):
    async with httpx.AsyncClient() as client:
        response = await client.put(
            f"{AUTH_SERVICE}/auth/profile",
            headers=request.headers,
            content=await request.body()
        )

    return response.json()


@router.delete("/account")
async def delete_account_route(request: Request):
    async with httpx.AsyncClient() as client:
        response = await client.delete(
            f"{AUTH_SERVICE}/auth/account",
            headers=request.headers
        )

    return response.json()




