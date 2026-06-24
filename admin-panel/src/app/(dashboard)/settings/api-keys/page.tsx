'use client';

import { useState } from 'react';
import { Key, Copy, Check, Eye, EyeOff } from 'lucide-react';

export default function ApiKeys() {
    const [apiKey, setApiKey] = useState('oc_live_51P8zJ2Fk9zR3m7v2a1b4c5d6e7f8g9h0');
    const [showKey, setShowKey] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(apiKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold">API Keys</h1>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
                <div>
                    <h2 className="text-xl font-bold mb-2">Public API Key</h2>
                    <p className="text-sm text-gray-500 mb-4">Use this key to authenticate your chat widget on your website.</p>
                    
                    <div className="flex items-center gap-2 p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <Key size={20} className="text-gray-400" />
                        <code className="flex-1 font-mono text-sm overflow-hidden text-ellipsis">
                            {showKey ? apiKey : '••••••••••••••••••••••••••••••••'}
                        </code>
                        <button onClick={() => setShowKey(!showKey)} className="text-gray-400 hover:text-gray-600">
                            {showKey ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                        <button onClick={handleCopy} className="bg-white border rounded-lg p-2 hover:bg-gray-50 transition shadow-sm text-gray-600">
                            {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                        </button>
                    </div>
                </div>

                <div className="pt-6 border-t">
                    <button className="text-blue-600 font-bold hover:underline">Regenerate Key</button>
                    <p className="text-[10px] text-gray-400 mt-1">Warning: Regenerating will break any existing widget installations.</p>
                </div>
            </div>
        </div>
    );
}
