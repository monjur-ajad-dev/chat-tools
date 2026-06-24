# OmniChat Admin Panel

A modern, high-performance admin dashboard built with Next.js 15, Tailwind CSS, and Shadcn UI. This dashboard allows agents to manage live chats, configure widget settings, and view analytics.

## Features

- **Live Chat Interface**: Real-time messaging with visitors.
- **Visitor Insights**: View visitor details, browser info, and history.
- **Widget Builder**: Customize branding, colors, and behavior of the chat widget.
- **Multi-tenant**: Secure access to business-specific data.
- **Responsive Design**: Works on desktop and mobile devices.

## Setup Instructions

### 1. Prerequisites
- Node.js 18+
- npm or yarn
- Backend Laravel API running

### 2. Installation
```bash
npm install
```

### 3. Environment Configuration
Create a `.env.local` file in the root:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_REVERB_APP_KEY=your-reverb-key
NEXT_PUBLIC_REVERB_HOST=localhost
NEXT_PUBLIC_REVERB_PORT=8080
NEXT_PUBLIC_REVERB_SCHEME=http
```

### 4. Running the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Development

- **App Router**: Uses Next.js App Router for routing.
- **Authentication**: Uses Laravel Sanctum via HTTP-only cookies or Bearer tokens.
- **Real-time**: Integrated with Laravel Echo and Reverb.
- **UI Components**: Built using Shadcn UI (Radix UI + Tailwind).

## Deployment

To create a production build:
```bash
npm run build
npm start
```
For Vercel deployment, follow the standard Next.js deployment guide.
