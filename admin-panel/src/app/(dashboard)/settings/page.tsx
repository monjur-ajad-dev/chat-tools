'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Building, Globe, Key, Bell, Shield, Smartphone } from 'lucide-react';

export default function Settings() {
    const navItems = [
        { label: 'General', icon: Building, href: '/settings', active: true },
        { label: 'Widget', icon: Smartphone, href: '/settings/widget' },
        { label: 'API Keys', icon: Key, href: '/settings/api-keys' },
        { label: 'Notifications', icon: Bell, href: '/settings/notifications' },
        { label: 'Security', icon: Shield, href: '/settings/security' },
    ];

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold">Settings</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <nav className="space-y-1">
                    {navItems.map(item => (
                        <Link key={item.label} href={item.href} 
                              className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition ${
                                item.active ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'hover:bg-gray-100 text-gray-600'
                              }`}>
                            <item.icon size={18} />
                            <span className="text-sm font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="md:col-span-3 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
                        <h2 className="text-xl font-bold">General Settings</h2>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                                <input type="text" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Acme Inc." />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Website URL</label>
                                <input type="text" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="https://acme.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Default Language</label>
                                <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
                                    <option>English</option>
                                    <option>Spanish</option>
                                    <option>French</option>
                                </select>
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end">
                            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
                                Save Changes
                            </button>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h2 className="text-xl font-bold mb-4 text-red-600">Danger Zone</h2>
                        <p className="text-sm text-gray-500 mb-4">Deleting your business account is permanent and cannot be undone.</p>
                        <button className="border border-red-200 text-red-600 px-6 py-2 rounded-lg font-bold hover:bg-red-50 transition">
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
