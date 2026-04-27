/**
 * NEXA INTELLIGENCE - CORE ENGINE v2.1
 * Features: Adaptive Response, Smart Keyword Mapping, Smooth UI Animations,
 *           Tool Click Popups, WhatsApp Order Redirect, Mobile Ready
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. INITIALIZE ICONS
    lucide.createIcons();

    // ─── WHATSAPP NUMBER ─────────────────────────────────────────────────────
    const WA_NUMBER = "923295459976"; // Apna number yahan change karo

    // ─── CHAT ELEMENTS ───────────────────────────────────────────────────────
    const chatToggle   = document.getElementById('ai-chat-toggle');
    const chatBox      = document.getElementById('ai-chat-box');
    const closeChat    = document.getElementById('close-chat');
    const chatInput    = document.getElementById('chat-input');
    const sendBtn      = document.getElementById('send-chat');
    const chatContent  = document.getElementById('chat-content');

    // ─── ORDER POPUP ELEMENTS ────────────────────────────────────────────────
    const orderPopup       = document.getElementById('order-popup');
    const selectedToolName = document.getElementById('selected-tool-name');
    const confirmOrderBtn  = document.getElementById('confirm-order');
    const cancelPopupBtn   = document.getElementById('cancel-popup');

    let currentTool = "";

    // ─── SHOW / HIDE POPUP ───────────────────────────────────────────────────
    function showPopup(toolName) {
        currentTool = toolName;
        selectedToolName.textContent = toolName;
        orderPopup.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function hidePopup() {
        orderPopup.classList.add('hidden');
        document.body.style.overflow = '';
        currentTool = "";
    }

    // Confirm → WhatsApp
    confirmOrderBtn.addEventListener('click', () => {
        const msg = encodeURIComponent(`Hi! I want to order: *${currentTool}*. Please guide me about pricing and delivery.`);
        window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
        hidePopup();
    });

    cancelPopupBtn.addEventListener('click', hidePopup);

    // Close popup on backdrop click
    orderPopup.addEventListener('click', (e) => {
        if (e.target === orderPopup) hidePopup();
    });

    // ─── TOOL ITEMS CLICK ────────────────────────────────────────────────────
    document.querySelectorAll('.tool-item').forEach(item => {
        item.addEventListener('click', () => {
            showPopup(item.textContent.trim());
        });
    });

    // ─── PRICING BUTTONS CLICK ───────────────────────────────────────────────
    document.querySelectorAll('.pricing-card button').forEach(btn => {
        btn.addEventListener('click', () => {
            // Button text se pack name nikalo (e.g. "Buy Student Pack" → "Student Pack")
            const packName = btn.textContent.trim().replace(/^Buy\s*/i, '');
            showPopup(packName);
        });
    });

    // ─── CHATBOT BRAIN ───────────────────────────────────────────────────────
    const BRAIN = {
        greetings: ["hi", "hello", "hey", "salam", "nexa", "yo"],
        pricing:   ["price", "cost", "how much", "rate", "fees", "dollar", "pkr", "buy"],
        tools:     ["inventory", "list", "canva", "chatgpt", "midjourney", "semrush", "ahrefs", "netflix", "adobe"],
        delivery:  ["delivery", "time", "how long", "instant", "receive", "get access"],
        owner:     ["owner", "developer", "who made", "agency", "axxro", "9xero"],
        support:   ["help", "contact", "whatsapp", "problem", "not working", "support"],
        security:  ["safe", "ban", "original", "scam", "legit", "secure"]
    };

    const RESPONSES = {
        greetings: "Welcome to Nexa Vault! I am your AI assistant. How can I help you access premium tools today?",
        pricing:   "We offer 3 tiers:\n• Student: $15/mo (Academic tools)\n• Freelancer: $39/mo (Design & AI tools)\n• Agency: $89/mo (Full SEO & Dev suite).",
        tools:     "Our vault includes 50+ tools like Canva Pro, ChatGPT Plus, Midjourney, Ahrefs, and Adobe Master Collection. Check the 'Inventory' section for details!",
        delivery:  "Once verified, access is delivered via WhatsApp or Email within 5–10 minutes. Almost instant!",
        owner:     "Nexa Tools is a specialized ecosystem developed by Axxro Digital (9Xero) for high-end digital access.",
        support:   "Need a human? Click the WhatsApp icon on the bottom-left to chat directly with our 24/7 support team.",
        security:  "All accounts are 100% secure and original. We provide a full replacement warranty if you face any issues.",
        fallback:  "I'm not sure about that. Try asking about 'Pricing', 'Tools', or 'Delivery'. You can also contact us on WhatsApp!"
    };

    function processInput(input) {
        const q = input.toLowerCase();
        if (BRAIN.greetings.some(k => q.includes(k))) return RESPONSES.greetings;
        if (BRAIN.pricing.some(k => q.includes(k)))   return RESPONSES.pricing;
        if (BRAIN.tools.some(k => q.includes(k)))     return RESPONSES.tools;
        if (BRAIN.delivery.some(k => q.includes(k)))  return RESPONSES.delivery;
        if (BRAIN.owner.some(k => q.includes(k)))     return RESPONSES.owner;
        if (BRAIN.support.some(k => q.includes(k)))   return RESPONSES.support;
        if (BRAIN.security.some(k => q.includes(k)))  return RESPONSES.security;
        return RESPONSES.fallback;
    }

    // ─── CHAT TOGGLE ─────────────────────────────────────────────────────────
    const toggleChat = (show) => {
        if (show) {
            chatBox.classList.add('show-chat');
            chatBox.style.display = 'flex';
            chatBox.style.animation = "chatReveal 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards";
            lucide.createIcons();
        } else {
            chatBox.style.animation = "chatHide 0.3s ease-in forwards";
            setTimeout(() => {
                chatBox.classList.remove('show-chat');
                chatBox.style.display = 'none';
            }, 300);
        }
    };

    chatToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleChat(!chatBox.classList.contains('show-chat'));
    });

    closeChat.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleChat(false);
    });

    document.addEventListener('click', (e) => {
        if (chatBox.classList.contains('show-chat') &&
            !chatBox.contains(e.target) &&
            !chatToggle.contains(e.target)) {
            toggleChat(false);
        }
    });

    // ─── MESSAGING ───────────────────────────────────────────────────────────
    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        const uDiv = document.createElement('div');
        uDiv.className = "flex flex-col gap-1 items-end ml-auto max-w-[85%]";
        uDiv.innerHTML = `<p class="bg-white text-black p-3 rounded-2xl rounded-tr-none text-xs leading-relaxed font-medium">${text}</p>`;
        chatContent.appendChild(uDiv);

        chatInput.value = '';
        chatContent.scrollTop = chatContent.scrollHeight;

        setTimeout(() => {
            const bDiv = document.createElement('div');
            bDiv.className = "flex flex-col gap-1 max-w-[85%]";
            const response = processInput(text);
            // Newlines ko <br> mein convert karo
            const formatted = response.replace(/\n/g, '<br>');
            bDiv.innerHTML = `<p class="bg-white/5 border border-white/5 p-3 rounded-2xl rounded-tl-none text-xs leading-relaxed text-gray-300">${formatted}</p>`;
            chatContent.appendChild(bDiv);
            chatContent.scrollTop = chatContent.scrollHeight;
            lucide.createIcons();
        }, 700);
    }

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

    // ─── SMOKY CURSOR (desktop only) ─────────────────────────────────────────
    const cursorDot     = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-dot-outline");

    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("mousemove", (e) => {
            cursorDot.style.opacity = "1";
            cursorOutline.style.opacity = "1";
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top  = `${e.clientY}px`;
            cursorOutline.animate({
                left: `${e.clientX - 15}px`,
                top:  `${e.clientY - 15}px`
            }, { duration: 500, fill: "forwards" });
        });
    }
});