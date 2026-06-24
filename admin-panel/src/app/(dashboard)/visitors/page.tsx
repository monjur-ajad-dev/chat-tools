'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Users, Search, MapPin, Globe, Monitor, Clock } from 'lucide-react';

export default function Visitors() {
    const [visitors, setVisitors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchVisitors();
    }, []);

    const fetchVisitors = async () => {
        try {
            // This endpoint would need to be created in the backend
            // For now, we'll use the existing conversations endpoint to extract visitors
            const res = await api.get('/v1/admin/conversations');
            const visitorData = res.data.conversations.map((c: any) => c.visitor);
            setVisitors(visitorData);
        } catch (error) {
            console.error('Failed to fetch visitors', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold">Visitors</h1>
                    <p className="text-gray-500">Track and manage people currently on your website.</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input type="text" placeholder="Search visitors..." className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                            <th className="px-6 py-4">Visitor</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Location</th>
                            <th className="px-6 py-4">Device</th>
                            <th className="px-6 py-4">Last Seen</th>
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {visitors.length > 0 ? visitors.map(v => (
                            <tr key={v.id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                                            {v.name?.[0] || 'V'}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold">{v.name || 'Anonymous Visitor'}</p>
                                            <p className="text-[10px] text-gray-400">{v.email || 'No email'}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                        Online
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <MapPin size={14} className="text-gray-400" />
                                        <span>New York, US</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Monitor size={14} className="text-gray-400" />
                                        <span>Chrome / Windows</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <Clock size={14} className="text-gray-400" />
                                        <span>2 mins ago</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <button className="text-blue-600 font-bold hover:underline">Chat</button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                                    <div className="flex flex-col items-center gap-2">
                                        <Users size={48} className="opacity-20" />
                                        <p>No visitors found</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
