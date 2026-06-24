<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OmniChat Widget</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script defer src="https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js"></script>
</head>
<body class="bg-gray-50 h-screen flex flex-col">
    <div x-data="chatWidget()" class="flex flex-col h-full">
        <!-- Header -->
        <div class="bg-blue-600 p-4 text-white flex items-center justify-between shadow-md">
            <div>
                <h3 class="font-bold text-lg" x-text="businessName">Loading...</h3>
                <p class="text-xs text-blue-100">We typically reply in minutes</p>
            </div>
        </div>

        <!-- Chat Area -->
        <div class="flex-1 overflow-y-auto p-4 space-y-4" id="message-container">
            <template x-for="msg in messages" :key="msg.id">
                <div :class="msg.sender_type === 'App\\Models\\Visitor' ? 'flex justify-end' : 'flex justify-start'">
                    <div :class="msg.sender_type === 'App\\Models\\Visitor' ? 'bg-blue-600 text-white' : 'bg-white border text-gray-800'" 
                         class="max-w-[80%] rounded-2xl px-4 py-2 shadow-sm text-sm"
                         x-text="msg.content">
                    </div>
                </div>
            </template>
        </div>

        <!-- Input Area -->
        <div class="p-4 bg-white border-t">
            <form @submit.prevent="sendMessage()" class="flex gap-2">
                <input type="text" x-model="newMessage" placeholder="Type a message..." 
                       class="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <button type="submit" class="bg-blue-600 text-white rounded-full p-2 hover:bg-blue-700 transition">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
            </form>
        </div>
    </div>

    <script>
        function chatWidget() {
            return {
                businessName: 'OmniChat',
                messages: [],
                newMessage: '',
                visitorId: localStorage.getItem('omnichat_visitor_id'),
                apiKey: new URLSearchParams(window.location.search).get('api_key'),

                async init() {
                    if (!this.apiKey) return;

                    // Init Business Info
                    const res = await fetch(`/api/v1/widget/init`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ api_key: this.apiKey })
                    });
                    const data = await res.json();
                    this.businessName = data.business.name;

                    // Register/Identify Visitor
                    if (!this.visitorId) {
                        const vRes = await fetch(`/api/v1/widget/visitor`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ 
                                api_key: this.apiKey,
                                external_id: 'guest_' + Math.random().toString(36).substr(2, 9)
                            })
                        });
                        const vData = await vRes.json();
                        this.visitorId = vData.visitor.id;
                        localStorage.setItem('omnichat_visitor_id', this.visitorId);
                    }
                },

                async sendMessage() {
                    if (!this.newMessage.trim()) return;

                    const content = this.newMessage;
                    this.newMessage = '';

                    // Optimistic update
                    this.messages.push({
                        id: Date.now(),
                        content: content,
                        sender_type: 'App\\Models\\Visitor'
                    });

                    const res = await fetch(`/api/v1/widget/messages`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            visitor_id: this.visitorId,
                            content: content
                        })
                    });
                }
            }
        }
    </script>
</body>
</html>
