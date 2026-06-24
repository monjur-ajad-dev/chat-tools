<?php

namespace App\Console\Commands;

use App\Models\Business;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class SetupOmniChat extends Command
{
    protected $signature = 'omnichat:setup';
    protected $description = 'Initial setup for OmniChat: Create a business and an admin user';

    public function handle()
    {
        $this->info('🚀 Welcome to OmniChat Setup');

        $businessName = $this->ask('Enter Business Name', 'Acme Inc.');
        $business = Business::create([
            'name' => $businessName,
            'slug' => Str::slug($businessName),
            'settings' => [
                'primaryColor' => '#2563eb',
                'welcomeMessage' => 'Hello! How can we help you?',
                'ai_enabled' => false,
            ]
        ]);

        $this->info("✅ Business created: {$business->name}");
        $this->line("🔑 API Key: <options=bold>{$business->api_key}</>");

        $name = $this->ask('Enter Admin Name', 'Admin User');
        $email = $this->ask('Enter Admin Email', 'admin@example.com');
        $password = $this->secret('Enter Password');

        $user = User::create([
            'business_id' => $business->id,
            'name' => $name,
            'email' => $email,
            'password' => Hash::make($password),
            'role' => 'admin',
        ]);

        $this->info("✅ Admin user created: {$user->email}");
        $this->info('🎉 Setup complete! You can now log in at http://localhost:3000/login');
    }
}
