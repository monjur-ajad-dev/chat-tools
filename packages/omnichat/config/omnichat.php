<?php

return [
    'table_prefix' => 'omnichat_',
    'reverb' => [
        'app_id' => env('REVERB_APP_ID'),
        'key' => env('REVERB_APP_KEY'),
        'secret' => env('REVERB_APP_SECRET'),
    ],
    'ai' => [
        'enabled' => env('OMNICHAT_AI_ENABLED', false),
        'openai_key' => env('OPENAI_API_KEY'),
    ],
];
