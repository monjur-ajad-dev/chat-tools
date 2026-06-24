<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Business;
use App\Models\Conversation;
use App\Models\Message;
use App\Models\Visitor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class WidgetController extends Controller
{
    public function init(Request $request)
    {
        $request->validate([
            'api_key' => 'required|string',
            'visitor_id' => 'nullable|string',
        ]);

        $business = Business::where('api_key', $request->api_key)
            ->where('is_active', true)
            ->firstOrFail();

        // Find or create visitor
        $visitor = null;
        if ($request->visitor_id) {
            $visitor = Visitor::find($request->visitor_id);
        }

        if (!$visitor) {
            $visitor = Visitor::create([
                'business_id' => $business->id,
                'last_seen_at' => now(),
                'ip_address' => $request->ip(),
                'browser' => $request->header('User-Agent'),
            ]);
        } else {
            $visitor->update(['last_seen_at' => now()]);
        }

        // Find or create conversation
        $conversation = Conversation::firstOrCreate([
            'business_id' => $business->id,
            'visitor_id' => $visitor->id,
            'status' => 'open',
        ]);

        // Load recent messages
        $messages = $conversation->messages()
            ->orderBy('created_at', 'asc')
            ->get();

        return response()->json([
            'business' => [
                'name' => $business->name,
                'settings' => $business->settings,
            ],
            'visitor' => $visitor,
            'conversation' => $conversation,
            'messages' => $messages,
        ]);
    }

    public function registerVisitor(Request $request)
    {
        $request->validate([
            'api_key' => 'required|string',
            'external_id' => 'nullable|string',
            'name' => 'nullable|string',
            'email' => 'nullable|email',
        ]);

        $business = Business::where('api_key', $request->api_key)->firstOrFail();

        $visitor = Visitor::updateOrCreate(
            [
                'business_id' => $business->id,
                'external_id' => $request->external_id,
            ],
            [
                'name' => $request->name,
                'email' => $request->email,
                'last_seen_at' => now(),
                'ip_address' => $request->ip(),
                'browser' => $request->header('User-Agent'),
            ]
        );

        return response()->json(['visitor' => $visitor]);
    }

    public function sendMessage(Request $request)
    {
        $request->validate([
            'visitor_id' => 'required|exists:visitors,id',
            'conversation_id' => 'required|exists:conversations,id',
            'content' => 'required|string',
        ]);

        $visitor = Visitor::findOrFail($request->visitor_id);
        $conversation = Conversation::where('id', $request->conversation_id)
            ->where('visitor_id', $visitor->id)
            ->firstOrFail();

        $message = $conversation->messages()->create([
            'sender_id' => $visitor->id,
            'sender_type' => Visitor::class,
            'content' => $request->content,
            'type' => 'text',
        ]);

        $conversation->update(['last_message_at' => now()]);

        broadcast(new \App\Events\MessageSent($message))->toOthers();

        if ($business->settings['ai_enabled'] ?? false) {
            \App\Jobs\ProcessAIResponse::dispatch($message);
        }

        if ($business->settings['telegram_enabled'] ?? false) {
            \App\Jobs\SendTelegramNotification::dispatch($message);
        }

        return response()->json(['message' => $message]);
    }
}
