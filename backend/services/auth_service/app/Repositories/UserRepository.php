<?php

namespace App\Repositories;
use Illuminate\Support\Facades\DB;


class UserRepository
{
    public function findByClerkId(string $clerkId)
    {
        return DB::table('users')->where('clerk_id', $clerkId)->first();
    }

    public function create(array $userData)
    {
        return DB::table('users')->insertGetId($userData);
    }

    public function update(string $clerkId, array $data)
    {
        return DB::table('users')->where('clerk_id', $clerkId)->update($data);
    }

    public function deleteByClerkId(string $clerkId)
    {
        return DB::table('users')->where('clerk_id', $clerkId)->delete();
    }
}