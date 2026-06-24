<?php

namespace OmniChat\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
use OmniChat\Models\Message;

class MessageSent implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $message;

    public function __construct(Message $message)
    {
        $this->message = $message->load(['conversation', 'sender']);
    }

    public function broadcastOn(): array
    {
        return [
            new PresenceChannel('chat.' . $this->message->conversation_id),
            new PrivateChannel('business.' . $this->message->conversation->business_id),
        ];
    }

    public function broadcastAs(): string
    {
        return 'message.sent';
    }
}
