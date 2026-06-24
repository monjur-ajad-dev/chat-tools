<?php

namespace OmniChat\Http\Controllers\API;

use Illuminate\Routing\Controller;
use OmniChat\Models\Conversation;
use OmniChat\Models\Message;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function getConversations(Request $request)
    {
        $business = $request->user()->business;

        if (!$business) {
            return response()->json(['error' => 'User not associated with a business'], 403);
        }

        $conversations = Conversation::where('business_id', $business->id)
            ->with(['visitor', 'messages' => function($q) {
                $q->latest()->limit(1);
            }])
            ->latest('last_message_at')
            ->get();

        return response()->json(['conversations' => $conversations]);
    }

    public function getMessages(Request $request, $id)
    {
        $conversation = Conversation::where('id', $id)
            ->where('business_id', $request->user()->business_id)
            ->firstOrFail();

        $messages = $conversation->messages()->oldest()->get();

        return response()->json(['messages' => $messages]);
    }

    public function sendMessage(Request $request)
    {
        $request->validate([
            'conversation_id' => 'required|exists:conversations,id',
            'content' => 'required|string',
        ]);

        $conversation = Conversation::where('id', $request->conversation_id)
            ->where('business_id', $request->user()->business_id)
            ->firstOrFail();

        $message = $conversation->messages()->create([
            'sender_id' => $request->user()->id,
            'sender_type' => get_class($request->user()),
            'content' => $request->content,
            'type' => 'text',
        ]);

        $conversation->update(['last_message_at' => now()]);

        if (class_exists('\OmniChat\Events\MessageSent')) {
            broadcast(new \OmniChat\Events\MessageSent($message))->toOthers();
        }

        return response()->json(['message' => $message]);
    }
}
