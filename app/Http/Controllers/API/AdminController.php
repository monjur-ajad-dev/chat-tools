<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function getConversations(Request $request)
    {
        $business = $request->user()->business;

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
            'sender_type' => \App\Models\User::class,
            'content' => $request->content,
            'type' => 'text',
        ]);

        $conversation->update(['last_message_at' => now()]);

        broadcast(new \App\Events\MessageSent($message))->toOthers();

        return response()->json(['message' => $message]);
    }
}
