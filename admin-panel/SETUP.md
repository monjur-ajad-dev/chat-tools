# Admin Panel Detailed Setup Guide

Follow these steps to set up the OmniChat Admin Panel for development and production.

## Step 1: Install Dependencies
Ensure you have Node.js 18 or 20 installed.
```bash
npm install
```

## Step 2: Environment Setup
Copy the example environment file:
```bash
cp .env.example .env.local
```
Update the following variables:
- `NEXT_PUBLIC_API_URL`: The full URL to your Laravel backend API (e.g., `http://localhost:8000/api`).
- `NEXT_PUBLIC_REVERB_APP_KEY`: Found in your Laravel `.env`.
- `NEXT_PUBLIC_REVERB_HOST`: Usually `localhost` for local dev.

## Step 3: Backend Configuration
Ensure your Laravel backend has CORS configured to allow requests from your frontend domain (usually `http://localhost:3000`).
In `config/cors.php`, add `http://localhost:3000` to `allowed_origins`.

## Step 4: Run Development Server
```bash
npm run dev
```

## Step 5: Verify Connection
1. Open the login page.
2. Check the browser console for any API connection errors.
3. Attempt to login with your agent credentials.

## Troubleshooting

### API Connection Refused
- Ensure Laravel is running: `php artisan serve`.
- Check if `NEXT_PUBLIC_API_URL` is correct.
- Check browser network tab for CORS errors.

### Real-time Messages Not Showing
- Ensure Reverb is running: `php artisan reverb:start`.
- Verify Reverb keys in `.env.local` match Laravel's `.env`.
- Check browser console for WebSocket connection errors.
