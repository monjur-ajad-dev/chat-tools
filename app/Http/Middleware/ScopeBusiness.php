<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ScopeBusiness
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if ($user = $request->user()) {
            if (!$user->business_id) {
                return response()->json(['error' => 'No business associated with this user.'], 403);
            }
            
            // Globally scope models or set business context
            // In a real SaaS, you might use a global scope on models.
            // For now, we'll just ensure the business_id is available.
        }

        return $next($request);
    }
}
