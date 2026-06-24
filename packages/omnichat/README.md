# OmniChat Laravel Package

A production-ready live chat system for Laravel. This package provides the core logic for managing businesses, visitors, conversations, and real-time messaging.

## Features

- **Multi-tenancy**: Isolated data per business using API keys.
- **Real-time Messaging**: Built-in support for Laravel Reverb/Pusher.
- **Visitor Tracking**: Track visitor sessions, browser info, and IP.
- **AI Integration**: Hooks for automated AI responses.
- **Admin API**: Secure endpoints for managing chats from an external admin panel.

## Installation

1. Add the repository to your root `composer.json`:
   ```json
   "repositories": [
       {
           "type": "path",
           "url": "packages/omnichat"
       }
   ]
   ```
2. Install the package:
   ```bash
   composer require omnichat/chat-package
   ```
3. Publish the configuration and migrations:
   ```bash
   php artisan vendor:publish --tag=omnichat-config
   php artisan migrate
   ```

## Configuration

The configuration file is located at `config/omnichat.php`. You can customize the table names, AI settings, and telegram notifications there.

## Usage

### Widget API
The package registers several API routes under `/api/v1/widget`:
- `POST /init`: Initialize the widget with an API key.
- `POST /visitor`: Register a visitor.
- `POST /messages`: Send a message.

### Admin API
Routes under `/api/v1/admin` (require Sanctum auth):
- `GET /conversations`: List all conversations for the business.
- `GET /conversations/{id}/messages`: Get message history.
- `POST /messages`: Send an agent reply.
