<?php

namespace OmniChat\Database\Seeders;

use Illuminate\Database\Seeder;
use OmniChat\Models\Business;

class ChatPackageSeeder extends Seeder
{
    public function run(): void
    {
        Business::updateOrCreate(
            ['slug' => 'default-business'],
            [
                'name' => 'Hourly Engineer',
                'api_key' => 'oc_live_51P8zJ2Fk9zR3m7v2a1b4c5d6e7f8g9h0',
                'settings' => [
                    'primary_color' => '#f15a24',
                    'welcome_message' => 'Hello! How can we help you today?',
                    'ai_enabled' => true,
                ],
                'is_active' => true,
            ]
        );
    }
}
