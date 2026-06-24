<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});

Broadcast::channel('chat.{conversationId}', function ($user, $conversationId) {
    // Basic check for agents
    if ($user instanceof \App\Models\User) {
        return ['id' => $user->id, 'name' => $user->name, 'type' => 'agent'];
    }
    
    // For visitors, we might need a custom auth guard.
    // For now, let's assume agents can access all chats in their business.
    return ['id' => $user->id, 'name' => $user->name, 'type' => 'visitor'];
});
