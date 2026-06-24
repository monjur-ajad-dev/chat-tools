'use client';

import { useState } from 'react';
import { Palette, Type, MessageSquare, Save, Zap } from 'lucide-react';

export default function WidgetBuilder() {
    const [settings, setSettings] = useState({
        primaryColor: '#2563eb',
        welcomeMessage: 'How can we help you today?',
        aiEnabled: false,
        position: 'right'
    });

    const handleSave = () => {
        // API call to save settings
        alert('Settings saved!');
    };

    return (
        <div className="p-8 max-w-5xl mx-auto flex gap-8">
            {/* Controls */}
            <div className="flex-1 space-y-6">
                <h1 className="text-2xl font-bold mb-6">Widget Builder</h1>
                
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
                    <div>
                        <label className="flex items-center gap-2 font-semibold mb-3">
                            <Palette size={18} className="text-blue-500" />
                            Primary Color
                        </label>
                        <div className="flex gap-3">
                            {['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#ea580c'].map(color => (
                                <button key={color} 
                                        onClick={() => setSettings({...settings, primaryColor: color})}
                                        className={`w-8 h-8 rounded-full border-2 ${settings.primaryColor === color ? 'border-gray-900' : 'border-transparent'}`}
                                        style={{ backgroundColor: color }} />
                            ))}
                            <input type="color" value={settings.primaryColor} onChange={(e) => setSettings({...settings, primaryColor: e.target.value})} className="w-8 h-8 rounded-full border-none cursor-pointer" />
                        </div>
                    </div>

                    <div>
                        <label className="flex items-center gap-2 font-semibold mb-3">
                            <Type size={18} className="text-blue-500" />
                            Welcome Message
                        </label>
                        <input type="text" value={settings.welcomeMessage} 
                               onChange={(e) => setSettings({...settings, welcomeMessage: e.target.value})}
                               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                        <div className="flex items-center gap-3">
                            <Zap className="text-blue-600" />
                            <div>
                                <p className="font-bold text-sm text-blue-900">AI Auto-Reply</p>
                                <p className="text-xs text-blue-700">Let AI answer common questions instantly</p>
                            </div>
                        </div>
                        <button onClick={() => setSettings({...settings, aiEnabled: !settings.aiEnabled})}
                                className={`w-12 h-6 rounded-full transition-colors relative ${settings.aiEnabled ? 'bg-blue-600' : 'bg-gray-300'}`}>
                            <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${settings.aiEnabled ? 'translate-x-6' : ''}`}></div>
                        </button>
                    </div>
                </div>

                <button onClick={handleSave} className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2">
                    <Save size={20} />
                    Save Settings
                </button>
            </div>

            {/* Preview */}
            <div className="w-80 space-y-4">
                <h2 className="text-lg font-bold text-gray-500 text-center">Live Preview</h2>
                <div className="bg-gray-200 h-[500px] rounded-3xl border-8 border-gray-900 relative overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-white flex flex-col">
                        <div className="p-4 flex items-center justify-between text-white" style={{ backgroundColor: settings.primaryColor }}>
                            <span className="font-bold">Chat with us</span>
                        </div>
                        <div className="flex-1 p-4 bg-gray-50 flex flex-col justify-end gap-2">
                            <div className="bg-white border rounded-2xl p-3 text-xs shadow-sm max-w-[80%]">
                                {settings.welcomeMessage}
                            </div>
                            <div className="text-white rounded-2xl p-3 text-xs shadow-sm max-w-[80%] self-end" style={{ backgroundColor: settings.primaryColor }}>
                                Hello! I have a question.
                            </div>
                        </div>
                        <div className="p-4 border-t flex gap-2">
                            <div className="flex-1 bg-gray-100 rounded-full h-8 px-4 flex items-center text-[10px] text-gray-400">Type message...</div>
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: settings.primaryColor }}>
                                <Save size={14} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
