<?php

namespace App\Services;

use App\Models\Message;
use Illuminate\Support\Facades\AI;

class ChatSearchService
{
    public function searchSimilar($query, $businessId)
    {
        // Using Laravel 13 Semantic Search capabilities
        // Note: This requires a vector-supported database or driver.
        return Message::query()
            ->where('business_id', $businessId)
            ->whereVectorSimilarTo('content', $query)
            ->limit(10)
            ->get();
    }
}
