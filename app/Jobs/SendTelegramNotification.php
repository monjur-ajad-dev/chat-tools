<?php

namespace App\Jobs;

use App\Models\Message;
use App\Services\TelegramService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class SendTelegramNotification implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $message;

    public function __construct(Message $message)
    {
        $this->message = $message;
    }

    public function handle(TelegramService $telegram): void
    {
        $conversation = $this->message->conversation;
        $business = $conversation->business;
        $telegramId = $business->settings['telegram_chat_id'] ?? null;

        if (!$telegramId) return;

        $text = "🔔 <b>New Message from {$conversation->visitor->name}</b>\n\n";
        $text .= "<i>\"{$this->message->content}\"</i>\n\n";
        $text .= "👉 <a href='".config('app.url')."/admin/inbox?conv={$conversation->id}'>Reply in Dashboard</a>";

        $telegram->sendMessage($telegramId, $text);
    }
}
