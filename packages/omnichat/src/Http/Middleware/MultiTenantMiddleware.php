<?php

namespace OmniChat\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use OmniChat\Models\Business;

class MultiTenantMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        $apiKey = $request->header('X-API-Key') ?: $request->input('api_key');

        if (!$apiKey) {
            return response()->json(['error' => 'API Key is missing'], 401);
        }

        $business = Business::where('api_key', $apiKey)
            ->where('is_active', true)
            ->first();

        if (!$business) {
            return response()->json(['error' => 'Invalid or inactive API Key'], 403);
        }

        // Attach business to the request
        $request->merge(['current_business' => $business]);

        return $next($request);
    }
}
