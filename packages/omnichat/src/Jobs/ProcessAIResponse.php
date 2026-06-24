<?php

namespace OmniChat\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use OmniChat\Models\Message;
use OmniChat\Models\Conversation;

class ProcessAIResponse implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $message;

    public function __construct(Message $message)
    {
        $this->message = $message;
    }

    public function handle()
    {
        $conversation = $this->message->conversation;
        $business = $conversation->business;

        if (!($business->settings['ai_enabled'] ?? false)) {
            return;
        }

        // Simulating AI Response logic
        // In production, you would call OpenAI API here
        $aiContent = "Hello! I am your AI assistant. How can I help you today? (Simulated response)";

        $aiMessage = $conversation->messages()->create([
            'sender_id' => 0, // 0 for AI
            'sender_type' => 'AI',
            'content' => $aiContent,
            'type' => 'text',
        ]);

        $conversation->update(['last_message_at' => now()]);

        if (class_exists('\OmniChat\Events\MessageSent')) {
            broadcast(new \OmniChat\Events\MessageSent($aiMessage))->toOthers();
        }
    }
}
