'use client';

import { useState, useEffect, useRef } from 'react';
import api from '@/lib/api';
import { useEcho } from '@/hooks/useEcho';
import {Send, User, Search, MoreVertical, MessageSquare} from 'lucide-react';

export default function Inbox() {
    const [conversations, setConversations] = useState<any[]>([]);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const echo = useEcho();
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetchConversations();
    }, []);

    useEffect(() => {
        if (selectedId) {
            fetchMessages(selectedId);
        }
    }, [selectedId]);

    useEffect(() => {
        if (!echo || !selectedId) return;

        const channel = echo.join(`chat.${selectedId}`)
            .listen('.message.sent', (data: any) => {
                setMessages(prev => [...prev, data.message]);
            });

        return () => {
            echo.leave(`chat.${selectedId}`);
        };
    }, [echo, selectedId]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const fetchConversations = async () => {
        try {
            const res = await api.get('/v1/admin/conversations');
            setConversations(res.data.conversations || []);
        } catch (error) {
            console.error('Failed to fetch conversations', error);
        }
    };

    const fetchMessages = async (id: number) => {
        try {
            const res = await api.get(`/v1/admin/conversations/${id}/messages`);
            setMessages(res.data.messages || []);
        } catch (error) {
            console.error('Failed to fetch messages', error);
        }
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedId) return;

        const content = newMessage;
        setNewMessage('');

        try {
            const res = await api.post('/v1/admin/messages', {
                conversation_id: selectedId,
                content: content
            });
            setMessages(prev => [...prev, res.data.message]);
        } catch (error) {
            console.error('Failed to send message', error);
        }
    };

    return (
        <div className="flex h-[calc(100vh-64px)] bg-white overflow-hidden">
            {/* Conversation List */}
            <div className="w-80 border-r flex flex-col">
                <div className="p-4 border-b">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input type="text" placeholder="Search chats..."
                               className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {conversations.map(conv => (
                        <div key={conv.id}
                             onClick={() => setSelectedId(conv.id)}
                             className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${selectedId === conv.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''}`}>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold">
                                    {conv.visitor.name?.[0] || 'V'}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-center mb-1">
                                        <h3 className="font-semibold text-sm truncate">{conv.visitor.name || 'Visitor'}</h3>
                                        <span className="text-[10px] text-gray-400">12:30 PM</span>
                                    </div>
                                    <p className="text-xs text-gray-500 truncate">{conv.messages?.[0]?.content || 'New conversation'}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            {selectedId ? (
                <div className="flex-1 flex flex-col bg-gray-50">
                    {/* Chat Header */}
                    <div className="p-4 bg-white border-b flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold">
                                V
                            </div>
                            <div>
                                <h3 className="font-bold">Visitor Details</h3>
                                <p className="text-xs text-green-500 flex items-center gap-1">
                                    <span className="w-2 h-2 bg-green-500 rounded-full"></span> Online
                                </p>
                            </div>
                        </div>
                        <button className="text-gray-400 hover:text-gray-600">
                            <MoreVertical size={20} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender_type === 'App\\Models\\User' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[70%] rounded-2xl px-4 py-2 shadow-sm ${
                                    msg.sender_type === 'App\\Models\\User' ? 'bg-blue-600 text-white' : 'bg-white border text-gray-800'
                                }`}>
                                    <p className="text-sm">{msg.content}</p>
                                    <span className={`text-[10px] mt-1 block ${msg.sender_type === 'App\\Models\\User' ? 'text-blue-100' : 'text-gray-400'}`}>
                                        12:45 PM
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t">
                        <form onSubmit={handleSend} className="flex gap-2">
                            <input type="text"
                                   value={newMessage}
                                   onChange={(e) => setNewMessage(e.target.value)}
                                   placeholder="Type a message..."
                                   className="flex-1 border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            <button type="submit" className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition flex items-center gap-2">
                                <Send size={18} />
                                <span>Send</span>
                            </button>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                    <MessageSquare size={64} className="mb-4 opacity-20" />
                    <p>Select a conversation to start chatting</p>
                </div>
            )}
        </div>
    );
}
