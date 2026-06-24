# OmniChat Package Usage Guide

This guide explains how to integrate and use the OmniChat package in your Laravel application.

## 1. Setting up the Models

The package models are located in the `OmniChat\Models` namespace. They are designed to work with a standard Laravel User model.

### Registering the User Relationship
In your `User` model, you should add a relationship to the `Business` model:

```php
public function business()
{
    return $this->belongsTo(\OmniChat\Models\Business::class);
}
```

## 2. API Authentication

The Admin API endpoints are protected by the `auth:sanctum` middleware by default. Ensure your users are authenticated before calling these endpoints.

### Example: Fetching Conversations
```javascript
const response = await fetch('/api/v1/admin/conversations', {
    headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
    }
});
const data = await response.json();
```

## 3. Real-time Events

The package broadcasts events using Laravel Echo. You can listen for these events in your frontend.

### Listening for New Messages
```javascript
Echo.join(`chat.${conversationId}`)
    .listen('.message.sent', (e) => {
        console.log('New message:', e.message);
    });
```

### Typing Indicators
```javascript
Echo.join(`chat.${conversationId}`)
    .whisper('typing', {
        name: user.name,
        typing: true
    })
    .listenForWhisper('typing', (e) => {
        console.log(`${e.name} is typing...`);
    });
```

## 4. Customizing AI Responses

To customize AI behavior, you can override the `ProcessAIResponse` job or listen for the `MessageSent` event and dispatch your own custom logic.

The default logic checks for `settings['ai_enabled']` in the `Business` model.

## 5. Middleware

- `omnichat.tenant`: Validates the `X-API-Key` header and attaches the business to the request.
- `omnichat.cors`: Enables CORS for widget requests.

You can use these in your own custom routes if needed.
