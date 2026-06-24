<?php

namespace App\Jobs;

use App\Models\Conversation;
use App\Models\Message;
use App\Models\Visitor;
use App\Events\MessageSent;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\AI; // New Laravel 13 AI SDK

class ProcessAIResponse implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $message;

    public function __construct(Message $message)
    {
        $this->message = $message;
    }

    public function handle(): void
    {
        $conversation = $this->message->conversation;
        $business = $conversation->business;

        if (!$business->settings['ai_enabled'] ?? false || $this->message->sender_type !== Visitor::class) {
            return;
        }

        // Using Laravel 13 first-party AI SDK
        $aiResponse = AI::chat()
            ->withSystemPrompt($business->settings['ai_prompt'] ?? 'You are a helpful customer support agent.')
            ->send($this->message->content);

        $aiMessage = $conversation->messages()->create([
            'sender_id' => 0,
            'sender_type' => 'AI',
            'content' => $aiResponse->content(),
            'type' => 'text',
        ]);

        broadcast(new MessageSent($aiMessage))->toOthers();
    }
}
