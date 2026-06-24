# Live Chat SaaS (OmniChat) Implementation Plan

OmniChat is a high-performance, multi-tenant live chat system designed to work both as a standalone SaaS and a portable Laravel package.

## 1. System Architecture

```mermaid
graph TD
    subgraph Client_Websites
        W[Widget JS]
        V[Visitor Browser]
    end

    subgraph Admin_Portal
        N[Next.js App Router]
        A[Agent/Admin Browser]
    end

    subgraph Backend_Infrastructure
        L[Laravel 11 API]
        R[Laravel Reverb - WebSocket]
        M[(MySQL - Primary DB)]
        RE[(Redis - Cache/Queue)]
    end

    W -->|REST API| L
    W <-->|WebSockets| R
    N -->|REST API + JWT| L
    N <-->|WebSockets| R
    L <--> M
    L <--> RE
    R <--> RE
```

---

## 2. Laravel Folder Structure (Package Mode)

To support both standalone and package usage, we use a service-provider-centric structure.

```text
chat-package/
├── src/
│   ├── ChatServiceProvider.php
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── API/ (Widget API)
│   │   │   └── Admin/ (Admin API)
│   │   └── Middleware/
│   │       ├── MultiTenantMiddleware.php
│   │       └── WidgetCorsMiddleware.php
│   ├── Models/
│   │   ├── Business.php
│   │   ├── Conversation.php
│   │   └── Message.php
│   ├── Events/
│   │   ├── MessageSent.php
│   │   └── TypingIndicator.php
│   ├── Jobs/
│   │   └── ProcessAIResponse.php
│   └── Database/
│       ├── Migrations/
│       └── Seeders/
├── config/
│   └── omnichat.php
├── routes/
│   ├── api.php
│   └── channels.php
└── resources/
    └── js/ (Widget source)
```

---

## 3. Next.js Folder Structure

```text
admin-panel/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── (dashboard)/
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── inbox/page.tsx (Live Chat Interface)
│   │   │   ├── settings/widget/page.tsx (Widget Builder)
│   │   │   └── team/page.tsx
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/ (Shadcn UI)
│   │   ├── chat/ (MessageList, ChatBubble, TypingEffect)
│   │   └── widget-preview/
│   ├── hooks/
│   │   ├── useEcho.ts (Reverb integration)
│   │   └── useChat.ts
│   └── lib/
│       └── api.ts (Axios client)
```

---

## 4. Database Schema

### Migrations Snippet

```php
// businesses table
Schema::create('businesses', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('domain')->nullable();
    $table->string('api_key')->unique();
    $table->json('settings')->nullable(); // Branding settings
    $table->timestamps();
});

// conversations table
Schema::create('conversations', function (Blueprint $table) {
    $table->id();
    $table->foreignId('business_id')->constrained();
    $table->foreignId('visitor_id')->constrained();
    $table->enum('status', ['open', 'closed', 'pending'])->default('open');
    $table->timestamps();
});

// messages table
Schema::create('messages', function (Blueprint $table) {
    $table->id();
    $table->foreignId('conversation_id')->constrained();
    $table->morphs('sender'); // visitor or user (agent)
    $table->text('content');
    $table->string('type')->default('text'); // text, image, file
    $table->timestamp('read_at')->nullable();
    $table->timestamps();
});
```

---

## 5. API Route Design

### Widget API (Public with API Key)
- `POST /v1/widget/init`: Initialize widget, returns business config.
- `POST /v1/widget/visitor`: Register/update visitor info.
- `GET /v1/widget/messages/{conv_id}`: Fetch chat history.
- `POST /v1/widget/messages`: Send message.

### Admin/Agent API (Protected by Sanctum)
- `GET /v1/admin/dashboard`: Stats.
- `GET /v1/admin/conversations`: List active chats.
- `POST /v1/admin/messages`: Agent reply.
- `PUT /v1/admin/widget-config`: Update branding.

---

## 6. Widget JS Architecture

The widget should be built using **Shadow DOM** to prevent CSS leakage and **Preact** for a small footprint (~4kb).

```javascript
// widget.js Entry Point
(function() {
    const script = document.currentScript;
    const apiKey = script.getAttribute('data-api-key');

    const container = document.createElement('div');
    container.id = 'omnichat-widget-root';
    document.body.appendChild(container);

    const shadow = container.attachShadow({ mode: 'open' });
    
    // Inject Styles + Preact App
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = 'https://api.yoursite.com/widget.css';
    shadow.appendChild(style);

    // Initialize App
    import('https://api.yoursite.com/widget-app.js').then(app => {
        app.init(shadow, apiKey);
    });
})();
```

---

## 7. Reverb & Realtime Setup

### Broadcast Events
- `MessageSent`: Broadcasted to `presence-chat.{conversation_id}`.
- `TypingIndicator`: Broadcasted as client-to-client or via server to `presence-chat.{conversation_id}`.

### Config
- Enable Reverb in `app.php`.
- Use `Pusher` protocol (standard for Reverb).
- Admin panel uses `laravel-echo` with `pusher-js`.

---

## 8. Development Roadmap

### Phase 1: Core Backend & DB (1-2 Weeks)
- Set up Laravel 11.
- Implement Multi-tenancy middleware.
- Database migrations and basic models.
- JWT/Sanctum Auth.

### Phase 2: Realtime & Messaging (1 Week)
- Integrate Laravel Reverb.
- Create `MessageSent` events.
- Implement Queue (Redis) for message processing.

### Phase 3: Admin Dashboard (2 Weeks)
- Next.js setup with Tailwind/Shadcn.
- Chat interface (Left sidebar: conversations, Right: chat area).
- Widget builder UI (Live preview).

### Phase 4: Widget Script (1 Week)
- Build the `widget.js` using Preact/Vanilla.
- Implement Iframe/Shadow DOM isolation.
- Integration test on a static HTML site.

### Phase 5: Polishing & AI (1 Week)
- OpenAI integration for auto-replies.
- Telegram/Email notifications.
- Analytics charts (Recharts/Chart.js).

---

## 9. Monetization & SaaS Tiers

| Tier | Price | Features |
| :--- | :--- | :--- |
| **Free** | $0 | 1 Agent, 100 chats/mo, Basic branding |
| **Pro** | $29/mo | Unlimited agents, AI Auto-reply, Full branding |
| **Enterprise** | $99/mo | Priority support, Analytics, Telegram integration, PDF exports |

---

## 10. Deployment Strategy

- **Backend**: VPS (Ubuntu) + Nginx + PHP 8.3-FPM.
- **WebSocket**: Reverb runs as a separate process (use Supervisor).
- **Database**: Managed MySQL or local.
- **Frontend**: Vercel or same VPS with Node.js.
- **Docker**: Optional but recommended for horizontal scaling (scale the Reverb worker).

---

## 11. Setup & Installation

### Backend (Laravel)
1. **Clone & Install**:
   ```bash
   composer install
   npm install
   ```
2. **Environment**:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
3. **Database**:
   - Create a database and update `.env`.
   - Run migrations: `php artisan migrate`.
   - Seed initial data: `php artisan db:seed`.
4. **Package Link**:
   - The package is located in `/packages/omnichat`.
   - Ensure `composer.json` has the path repository for local development in root `composer.json`.

### Frontend (Admin Panel)
1. **Install**:
   ```bash
   cd admin-panel
   npm install
   ```
2. **Environment**:
   ```bash
   cp .env.example .env.local
   ```
   - Update `NEXT_PUBLIC_API_URL` to point to your Laravel API.

---

## 12. Running the Application

### Development Mode
1. **Backend Server**: `php artisan serve`
2. **Realtime (Reverb)**: `php artisan reverb:start`
3. **Queue Worker**: `php artisan queue:work`
4. **Vite (Assets)**: `npm run dev`
5. **Admin Panel**: `cd admin-panel && npm run dev`

---

## 13. Reset & Revert Procedures

### Database Reset
If you need to start fresh with the database:
```bash
php artisan migrate:fresh --seed
```

### Cache Clearing
To clear all caches (Config, Route, View, Application):
```bash
php artisan optimize:clear
```

### Hard Revert (Git)
To discard all local changes and sync with the latest commit:
```bash
git reset --hard HEAD
git clean -fd
```

---

## 14. Package Development Step-by-Step

### 1. Moving Core Logic to Package
- Move Models from `app/Models` to `packages/omnichat/src/Models`.
- Move Controllers from `app/Http/Controllers/API` to `packages/omnichat/src/Http/Controllers`.
- Update namespaces from `App\` to `OmniChat\`.

### 2. Registering Resources
- Update `ChatServiceProvider.php` to load:
  - Migrations: `$this->loadMigrationsFrom(__DIR__.'/../database/migrations');`
  - Routes: `$this->loadRoutesFrom(__DIR__.'/../routes/api.php');`
  - Config: `$this->mergeConfigFrom(__DIR__.'/../config/omnichat.php', 'omnichat');`

### 3. Usage in Main App
- Add the package to root `composer.json`:
  ```json
  "repositories": [
      {
          "type": "path",
          "url": "packages/omnichat"
      }
  ],
  "require": {
      "omnichat/chat-package": "*"
  }
  ```
- Run `composer update omnichat/chat-package`.
