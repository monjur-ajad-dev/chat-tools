import { useEffect, useState } from 'react';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

// @ts-ignore
if (typeof window !== 'undefined') {
    window.Pusher = Pusher;
}

export const useEcho = () => {
    const [echo, setEcho] = useState<Echo | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        const echoInstance = new Echo({
            broadcaster: 'reverb',
            key: process.env.NEXT_PUBLIC_REVERB_APP_KEY || 'omnichat_key',
            wsHost: process.env.NEXT_PUBLIC_REVERB_HOST || 'localhost',
            wsPort: parseInt(process.env.NEXT_PUBLIC_REVERB_PORT || '8080'),
            wssPort: parseInt(process.env.NEXT_PUBLIC_REVERB_PORT || '8080'),
            forceTLS: false,
            enabledTransports: ['ws', 'wss'],
            authEndpoint: 'http://localhost/chat_package/public/api/broadcasting/auth',
            auth: {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        });

        setEcho(echoInstance);

        return () => {
            if (echoInstance) {
                echoInstance.disconnect();
            }
        };
    }, []);

    return echo;
};
