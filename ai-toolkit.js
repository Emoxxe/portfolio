// ==========================================
// Future AI Toolkit App Logic
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Elegant Reveal Animations ---
    // Specifically targeting the new fade-up elements not already tracked by script.js
    const aiObserverOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const aiObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Unobserve after animating once
                // aiObserver.unobserve(entry.target); 
            }
        });
    }, aiObserverOptions);

    // Grab elements specific to AI Toolkit
    const fadeElements = document.querySelectorAll('.fade-up, .reveal-up, .reveal-left, .reveal-right');

    fadeElements.forEach(el => {
        aiObserver.observe(el);
    });

    // --- Mockup Tab Switching Logic ---
    const tabs = document.querySelectorAll('.mockup-tabs span');
    const panels = document.querySelectorAll('.mockup-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            // Hide all panels
            panels.forEach(p => {
                p.classList.remove('active', 'flex');
                p.classList.add('hidden');
            });

            // Show target panel
            const targetId = tab.getAttribute('data-target');
            if (targetId) {
                const targetPanel = document.getElementById(targetId);
                if (targetPanel) {
                    targetPanel.classList.remove('hidden');
                    targetPanel.classList.add('active', 'flex');
                }
            }
        });
    });

    // --- Mockup Sidebar Logic ---
    const sidebarItems = document.querySelectorAll('.sidebar-item');

    sidebarItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from all
            sidebarItems.forEach(t => t.classList.remove('active'));
            // Add active to clicked
            item.classList.add('active');
        });
    });

    // --- Floating AI Chat Widget Logic ---
    const chatToggleBtn = document.getElementById('ai-chat-toggle');
    const closeChatBtn = document.getElementById('close-chat-btn');
    const chatInterface = document.getElementById('ai-chat-interface');
    const chatInput = document.getElementById('ai-chat-input');
    const sendBtn = document.getElementById('ai-send-btn');
    const messagesContainer = document.getElementById('ai-messages-container');

    // Toggle Chat Open/Close
    chatToggleBtn.addEventListener('click', () => {
        chatInterface.classList.add('open');
        chatToggleBtn.classList.add('scale-0'); // Hide the toggle button when open
        chatInput.focus();
    });

    closeChatBtn.addEventListener('click', () => {
        chatInterface.classList.remove('open');
        chatToggleBtn.classList.remove('scale-0');
    });

    // Handle Sending Messages
    const handleSendMessage = () => {
        const text = chatInput.value.trim();
        if (!text) return;

        // Add user message
        const userMsgHTML = `
            <div class="message user-msg glass-panel self-end text-sm p-3 rounded-lg border border-gray-700 bg-opacity-20 bg-purple-500">
                ${text}
            </div>
        `;
        messagesContainer.insertAdjacentHTML('beforeend', userMsgHTML);
        chatInput.value = '';
        scrollToBottom();

        // Simulate AI Typing
        const typingHTML = `
            <div id="typing-indicator" class="message ai-msg glass-subtle self-start text-sm p-3 rounded-lg border border-gray-800">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        messagesContainer.insertAdjacentHTML('beforeend', typingHTML);
        scrollToBottom();

        // Simulate AI Response Delay
        setTimeout(() => {
            const indicator = document.getElementById('typing-indicator');
            if (indicator) indicator.remove();

            // Simple fake responses based on context
            let aiResponse = "I am a simulated instance of FutureAI. In a production environment, I would connect to your specific NLP or Logic models via our API.";
            if (text.toLowerCase().includes('code') || text.toLowerCase().includes('python') || text.toLowerCase().includes('js')) {
                aiResponse = "I can certainly help you write code! For example, establishing an API connection requires just 3 lines using our SDK:\n\n```python\nimport futureai\nclient = futureai.Client(api_key)\nresponse = client.chat('Hello')\n```";
            } else if (text.toLowerCase().includes('hello') || text.toLowerCase().includes('hi')) {
                aiResponse = "Hello there! What kind of application are we building today?";
            }

            // Parse Code Blocks and inline code
            let formatText = aiResponse.replace(/```(\w+)?\n([\s\S]*?)```/g, '<div class="code-block bg-darker rounded p-3 text-xs font-mono text-cyan my-2 overflow-x-auto whitespace-pre">$2</div>');

            formatText = formatText.replace(/\n\n/g, '<br><br>').replace(/`([^`]+)`/g, '<code class="text-cyan bg-darker px-1 rounded">$1</code>');

            const aiMsgHTML = `
                <div class="message ai-msg glass-subtle self-start text-sm p-3 rounded-lg border border-gray-800">
                    ${formatText}
                </div>
            `;
            messagesContainer.insertAdjacentHTML('beforeend', aiMsgHTML);
            scrollToBottom();

        }, 1500);
    };

    sendBtn.addEventListener('click', handleSendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });

    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

});
