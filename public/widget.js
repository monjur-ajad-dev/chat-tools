(function () {
    console.log("OmniChat: Loader script detected");

    function init() {
        const script = document.getElementById('omnichat-integration') ||
            document.querySelector('script[src*="widget.js"]');

        const apiKey = script ? script.getAttribute('data-api-key') : null;
        const apiUrl = 'http://localhost/chat_package/public';

        if (!apiKey) {
            console.error('OmniChat: API Key is missing!');
            return;
        }

        if (document.getElementById('omnichat-container')) return;

        const style = document.createElement('style');
        style.innerHTML = `
            #omnichat-container {
                position: fixed !important;
                bottom: 20px !important;
                right: 20px !important;
                width: 60px;
                height: 60px;
                z-index: 2147483647 !important;
            }
            #omnichat-button {
                width: 60px;
                height: 60px;
                border-radius: 50%;
                background-color: #2563eb;
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                transition: transform 0.2s;
                border: 2px solid white;
            }
            #omnichat-button:hover { transform: scale(1.1); }
            #omnichat-window {
                display: none;
                position: absolute;
                bottom: 80px;
                right: 0;
                width: 350px;
                height: 500px;
                background: white;
                border-radius: 12px;
                box-shadow: 0 8px 24px rgba(0,0,0,0.2);
                overflow: hidden;
                flex-direction: column;
                border: 1px solid #e5e7eb;
            }
            #omnichat-window.active { display: flex; }
        `;
        document.head.appendChild(style);

        const container = document.createElement('div');
        container.id = 'omnichat-container';
        container.innerHTML = `
            <div id="omnichat-window">
                <iframe src="${apiUrl}/omnichat-api/v1/widget/ui?api_key=${apiKey}" style="width:100%; height:100%; border:none;"></iframe>
            </div>
            <div id="omnichat-button">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            </div>
        `;

        document.body.appendChild(container);

        // RE-ADDED: Toggle logic
        const button = container.querySelector('#omnichat-button');
        const windowElem = container.querySelector('#omnichat-window');

        button.onclick = (e) => {
            e.stopPropagation();
            windowElem.classList.toggle('active');
        };

        console.log("OmniChat: Widget initialized and click handler attached");
    }

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        init();
    } else {
        window.addEventListener('load', init);
    }
})();
