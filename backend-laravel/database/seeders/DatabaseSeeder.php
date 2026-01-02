<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Seed admin users first
        $this->call(AdminSeeder::class);
        
        // Then seed announcements (requires users to exist)
        $this->call(AnnouncementSeeder::class);
    }
}
