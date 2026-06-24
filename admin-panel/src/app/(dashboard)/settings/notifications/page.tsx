'use client';

import { useState } from 'react';
import { Bell, Mail, Smartphone, MessageSquare } from 'lucide-react';

export default function Notifications() {
    const [settings, setSettings] = useState({
        emailNotifications: true,
        browserPush: false,
        telegramAlerts: true
    });

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold">Notifications</h1>
            
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y">
                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                            <Mail size={24} />
                        </div>
                        <div>
                            <p className="font-bold">Email Notifications</p>
                            <p className="text-sm text-gray-500">Receive summaries of missed chats via email.</p>
                        </div>
                    </div>
                    <button onClick={() => setSettings({...settings, emailNotifications: !settings.emailNotifications})}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.emailNotifications ? 'bg-blue-600' : 'bg-gray-300'}`}>
                        <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${settings.emailNotifications ? 'translate-x-6' : ''}`}></div>
                    </button>
                </div>

                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
                            <Smartphone size={24} />
                        </div>
                        <div>
                            <p className="font-bold">Browser Push Notifications</p>
                            <p className="text-sm text-gray-500">Get alerted instantly when someone starts a chat.</p>
                        </div>
                    </div>
                    <button onClick={() => setSettings({...settings, browserPush: !settings.browserPush})}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.browserPush ? 'bg-blue-600' : 'bg-gray-300'}`}>
                        <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${settings.browserPush ? 'translate-x-6' : ''}`}></div>
                    </button>
                </div>

                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="bg-green-100 p-3 rounded-xl text-green-600">
                            <MessageSquare size={24} />
                        </div>
                        <div>
                            <p className="font-bold">Telegram Alerts</p>
                            <p className="text-sm text-gray-500">Connected to: @OmniChatBot</p>
                        </div>
                    </div>
                    <button onClick={() => setSettings({...settings, telegramAlerts: !settings.telegramAlerts})}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.telegramAlerts ? 'bg-blue-600' : 'bg-gray-300'}`}>
                        <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${settings.telegramAlerts ? 'translate-x-6' : ''}`}></div>
                    </button>
                </div>
            </div>
        </div>
    );
}
