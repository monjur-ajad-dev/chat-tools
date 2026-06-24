'use client';

import { Shield, Lock, Smartphone, Fingerprint } from 'lucide-react';

export default function Security() {
    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold">Security</h1>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
                <div className="flex items-start gap-4">
                    <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
                        <Lock size={24} />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold mb-1">Password Management</h3>
                        <p className="text-sm text-gray-500 mb-4">Ensure your account is using a strong, unique password.</p>
                        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-800 transition">
                            Change Password
                        </button>
                    </div>
                </div>

                <div className="pt-6 border-t flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                        <Fingerprint size={24} />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold mb-1">Two-Factor Authentication (2FA)</h3>
                        <p className="text-sm text-gray-500 mb-4">Add an extra layer of security to your account.</p>
                        <button className="border border-blue-200 text-blue-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-50 transition">
                            Enable 2FA
                        </button>
                    </div>
                </div>

                <div className="pt-6 border-t flex items-start gap-4">
                    <div className="bg-green-100 p-3 rounded-xl text-green-600">
                        <Shield size={24} />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold mb-1">Sessions</h3>
                        <p className="text-sm text-gray-500 mb-4">You are currently logged in from 1 device.</p>
                        <button className="text-red-600 text-sm font-bold hover:underline">
                            Log out of all other sessions
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
