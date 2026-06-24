'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { MessageSquare, Users, Settings, BarChart2, Inbox, LogOut, ChevronRight } from 'lucide-react';
import api from '@/lib/api';

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const menuItems = [
        { href: '/dashboard', label: 'Dashboard', icon: BarChart2 },
        { href: '/inbox', label: 'Inbox', icon: Inbox },
        { href: '/visitors', label: 'Visitors', icon: Users },
        { href: '/settings', label: 'Settings', icon: Settings },
    ];

    const handleLogout = async () => {
        try {
            await api.post('/logout');
        } catch (error) {
            console.error('Logout failed on server, clearing local session anyway', error);
        } finally {
            localStorage.removeItem('token');
            router.push('/login');
        }
    };

    return (
        <div className="w-72 bg-slate-900 text-white min-h-screen p-6 flex flex-col shadow-2xl">
            <div className="mb-10 px-2 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <MessageSquare size={24} className="text-white" />
                </div>
                <h1 className="text-2xl font-black tracking-tight">OmniChat</h1>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map(item => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href} 
                              className={`flex items-center justify-between group px-4 py-3 rounded-xl transition-all duration-200 ${
                                isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                              }`}>
                            <div className="flex items-center gap-3">
                                <item.icon size={20} className={isActive ? 'text-white' : 'group-hover:text-blue-400'} />
                                <span className="font-semibold text-sm">{item.label}</span>
                            </div>
                            {isActive && <ChevronRight size={16} />}
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-slate-800 pt-6 mt-auto">
                <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-lg shadow-inner">
                        A
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate">Admin User</p>
                        <p className="text-[10px] text-slate-500 font-medium">Premium Plan</p>
                    </div>
                    <button onClick={handleLogout} className="text-slate-500 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-slate-700">
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
