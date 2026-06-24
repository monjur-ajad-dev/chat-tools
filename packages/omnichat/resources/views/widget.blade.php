<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OmniChat Widget</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pusher/8.3.0/pusher.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/laravel-echo@1.16.1/dist/echo.iife.js"></script>
    <style>
        body {
            font-family: sans-serif;
            background: transparent;
        }

        .message-bubble {
            max-width: 80%;
            padding: 8px 12px;
            border-radius: 12px;
            margin-bottom: 8px;
        }

        .visitor {
            background: #2563eb;
            color: white;
            align-self: flex-end;
        }

        .agent {
            background: #f3f4f6;
            color: #1f2937;
            align-self: flex-start;
        }
    </style>
</head>

<body class="flex flex-col h-screen bg-white">
    <div class="bg-blue-600 text-white p-4 flex items-center justify-between shadow-sm">
        <h3 class="font-bold">OmniChat</h3>
        <button id="close" class="text-white hover:text-gray-200">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6L6 18M6 6l12 12"></path>
            </svg>
        </button>
    </div>

    <div id="messages" class="flex-1 overflow-y-auto p-4 flex flex-col">
        <div class="agent message-bubble">
            Hello! How can we help you today?
        </div>
    </div>

    <div class="p-4 border-t">
        <form id="chat-form" class="flex gap-2">
            <input type="text" id="input" placeholder="Type a message..."
                class="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <button type="submit"
                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Send
            </button>
        </form>
    </div>

    <script>
        const urlParams = new URLSearchParams(window.location.search);
        const apiKey = urlParams.get('api_key');
        let visitorId = localStorage.getItem('omnichat_visitor_id');
        let conversationId = localStorage.getItem('omnichat_conversation_id');

        const form = document.getElementById('chat-form');
        const input = document.getElementById('input');
        const messages = document.getElementById('messages');

        // 1. Initialize Connection
        async function initChat() {
            console.log("OmniChat: Initializing UI...");
            try {
                // Pointing to main app API routes
                const initUrl = "{{ url('api/v1/widget/init') }}";
                console.log("OmniChat: Fetching from", initUrl);

                const response = await fetch(initUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ api_key: apiKey, visitor_id: visitorId })
                });
                const data = await response.json();

                if (data.visitor) {
                    visitorId = data.visitor.id;
                    localStorage.setItem('omnichat_visitor_id', visitorId);
                }
                if (data.conversation) {
                    conversationId = data.conversation.id;
                    localStorage.setItem('omnichat_conversation_id', conversationId);
                }

                // Load existing messages
                if (data.messages) {
                    messages.innerHTML = '';
                    data.messages.forEach(msg => {
                        addMessage(msg.content, msg.sender_type.includes('Visitor') ? 'visitor' : 'agent');
                    });
                }
                console.log("OmniChat: Connection established");

                // Initialize Real-time Listener
                const echo = new Echo({
                    broadcaster: 'reverb',
                    key: '{{ config('reverb.apps.0.key') }}',
                    wsHost: window.location.hostname,
                    wsPort: 8080,
                    forceTLS: false,
                    enabledTransports: ['ws', 'wss'],
                });

                echo.channel(`chat.${conversationId}`)
                    .listen('.message.sent', (data) => {
                        console.log("OmniChat: New message received", data);
                        if (data.message.sender_type.includes('User')) {
                            addMessage(data.message.content, 'agent');
                        }
                    });

            } catch (err) {
                console.error("OmniChat: Failed to initialize", err);
            }
        }

        initChat();

        // 2. Handle Sending Messages
        form.onsubmit = async (e) => {
            e.preventDefault();
            const content = input.value.trim();
            if (!content) return;

            if (!conversationId) {
                alert("Chat is still initializing. Please wait a moment.");
                return;
            }

            // Optimistic UI update
            addMessage(content, 'visitor');
            input.value = '';

            try {
                const msgUrl = "{{ url('api/v1/widget/messages') }}";
                console.log("OmniChat: Sending message to", msgUrl);
                const response = await fetch(msgUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        api_key: apiKey,
                        conversation_id: conversationId,
                        visitor_id: visitorId,
                        content: content
                    })
                });

                if (!response.ok) {
                    throw new Error("Server error");
                }
                console.log("OmniChat: Message sent");
            } catch (err) {
                console.error('Failed to send message:', err);
                alert("Failed to send message. Please try again.");
            }
        };

        function addMessage(text, type) {
            const div = document.createElement('div');
            div.className = `${type} message-bubble`;
            div.textContent = text;
            messages.appendChild(div);
            messages.scrollTop = messages.scrollHeight;
        }

        document.getElementById('close').onclick = () => {
            window.parent.postMessage('omnichat-close', '*');
        };
    </script>
</body>

</html>