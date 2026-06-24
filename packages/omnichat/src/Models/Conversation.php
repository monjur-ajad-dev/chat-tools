<?php

namespace OmniChat\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Conversation extends Model
{
    use HasFactory;

    protected $fillable = [
        'business_id',
        'visitor_id',
        'status',
        'last_message_at',
    ];

    protected $casts = [
        'last_message_at' => 'datetime',
    ];

    public function business()
    {
        return $this->belongsTo(Business::class);
    }

    public function visitor()
    {
        return $this->belongsTo(Visitor::class);
    }

    public function messages()
    {
        return $this->hasMany(Message::class);
    }

    public function assignments()
    {
        return $this->hasMany(AgentAssignment::class);
    }

    public function agents()
    {
        return $this->belongsToMany(config('auth.providers.users.model'), 'agent_assignments', 'conversation_id', 'user_id');
    }
}
