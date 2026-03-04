/**
 * TradeVerse — Strategy Builder Logic
 * AI Chat + Live Parameter Updates
 */

let chatStep = 0;
const chatScript = MOCK.chatScript;

document.addEventListener('DOMContentLoaded', () => {
    // Show first AI message
    addChatBubble(chatScript[0].text, 'ai');
    chatStep = 1;

    // Init confidence gauge
    updateConfidence(15);

    // Slider listeners
    const slSlider = document.getElementById('stopLossSlider');
    const tgtSlider = document.getElementById('targetSlider');

    if (slSlider) {
        slSlider.addEventListener('input', (e) => {
            document.getElementById('stopLossValue').textContent = parseFloat(e.target.value).toFixed(1) + '%';
        });
    }
    if (tgtSlider) {
        tgtSlider.addEventListener('input', (e) => {
            document.getElementById('targetValue').textContent = parseFloat(e.target.value).toFixed(1) + '%';
        });
    }
});


function addChatBubble(text, role) {
    const container = document.getElementById('chatMessages');
    if (!container) return;

    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${role}`;
    bubble.innerHTML = text.replace(/\n/g, '<br>');
    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
}

function showTypingIndicator() {
    const container = document.getElementById('chatMessages');
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.id = 'typingDots';
    typing.innerHTML = '<span></span><span></span><span></span>';
    container.appendChild(typing);
    container.scrollTop = container.scrollHeight;
}

function removeTypingIndicator() {
    const dots = document.getElementById('typingDots');
    if (dots) dots.remove();
}


function sendMessage() {
    const input = document.getElementById('chatInput');
    if (!input || !input.value.trim()) return;

    const userMsg = input.value.trim();
    input.value = '';

    // Add user message
    addChatBubble(userMsg, 'user');

    // Simulate AI response
    showTypingIndicator();

    setTimeout(() => {
        removeTypingIndicator();

        if (chatStep < chatScript.length) {
            // Skip user messages in script, find next AI message
            chatStep++;
            while (chatStep < chatScript.length && chatScript[chatStep].role === 'user') {
                chatStep++;
            }

            if (chatStep < chatScript.length) {
                addChatBubble(chatScript[chatStep].text, 'ai');
                chatStep++;
                updateParams();
            }
        } else {
            addChatBubble("Your strategy is all set! Click 'Activate Strategy' to go live. \u{1F680}", 'ai');
        }
    }, 1200);
}


function updateParams() {
    const step = Math.min(chatStep, 10);
    const progress = Math.min((step / 10) * 100, 100);

    // Update progress
    const bar = document.getElementById('progressBar');
    const badge = document.getElementById('progressBadge');
    if (bar) bar.style.width = progress + '%';
    if (badge) badge.textContent = `Step ${Math.min(Math.ceil(step / 2), 6)} of 6`;

    // Reveal params progressively
    if (step >= 2) revealParam('paramName', true);
    if (step >= 3) {
        revealParam('paramIndicator', true);
        updateParamContent('paramIndicator', '<div style="background:var(--primary-dim);border:1px solid rgba(0,212,255,0.2);border-radius:var(--radius-sm);padding:10px 14px;font-size:0.875rem;color:var(--primary);font-weight:600;">RSI (Relative Strength Index)</div>');
    }
    if (step >= 5) {
        revealParam('paramTimeframe', true);
        // Highlight 15min
        const opts = document.querySelectorAll('.tf-option');
        opts.forEach((o, i) => {
            if (i === 1) {
                o.style.background = 'var(--primary-dim)';
                o.style.borderColor = 'var(--primary)';
                o.style.color = 'var(--primary)';
            }
        });
    }
    if (step >= 7) revealParam('paramStopLoss', true);
    if (step >= 8) revealParam('paramTarget', true);
    if (step >= 9) {
        revealParam('paramRisk', true);
        updateParamContent('paramRisk', '<div style="background:var(--profit-dim);border:1px solid rgba(0,255,136,0.2);border-radius:var(--radius-sm);padding:10px 14px;font-size:0.875rem;color:var(--profit);font-weight:600;">\u20B910,000 (2% of capital)</div>');
    }

    // Update confidence
    const conf = Math.min(15 + step * 9, 92);
    updateConfidence(conf);

    // Update strategy rules
    if (step >= 8) {
        document.getElementById('strategyRules').innerHTML = `
            <div style="margin-bottom:4px;"><span style="color:var(--primary);">Entry:</span> RSI < 30 on 15-min chart</div>
            <div style="margin-bottom:4px;"><span style="color:var(--profit);">Exit:</span> RSI > 70 or Target +4%</div>
            <div style="margin-bottom:4px;"><span style="color:var(--loss-mild);">Stop Loss:</span> -2% from entry</div>
            <div><span style="color:var(--accent);">Risk:</span> \u20B910,000 per trade</div>
        `;
    }

    // Enable activate button
    if (step >= 9) {
        const btn = document.getElementById('activateBtn');
        if (btn) {
            btn.disabled = false;
            btn.style.animation = 'glow 2s ease-in-out infinite';
        }
    }
}


function revealParam(id, active) {
    const el = document.getElementById(id);
    if (el) {
        el.style.opacity = active ? '1' : '0.4';
        el.style.transition = 'opacity 0.5s ease-out';
    }
}

function updateParamContent(id, html) {
    const el = document.getElementById(id);
    if (el) {
        const container = el.querySelector('div[style*="background:var(--bg-tertiary)"]');
        if (container) container.outerHTML = html;
    }
}


function updateConfidence(value) {
    const container = document.getElementById('confidenceGauge');
    if (container) {
        container.innerHTML = createSignalGauge(value);
    }
}


function activateStrategy() {
    const nameInput = document.getElementById('strategyNameInput');
    const name = nameInput ? nameInput.value || 'RSI Mean Reversion v1' : 'RSI Mean Reversion v1';

    // Launch confetti!
    launchConfetti();

    // Show success message in chat
    addChatBubble(`\u{2705} <strong>"${name}"</strong> is now active! Head to the <a href="/trade" style="color:var(--primary);text-decoration:underline;">Trade page</a> to see signals. Good luck! \u{1F389}`, 'ai');

    // Disable button
    const btn = document.getElementById('activateBtn');
    if (btn) {
        btn.textContent = '\u2705 Strategy Active!';
        btn.style.background = 'var(--profit-dim)';
        btn.style.color = 'var(--profit)';
        btn.style.boxShadow = 'none';
        btn.disabled = true;
        btn.style.animation = 'none';
    }

    // Update confidence to 100
    updateConfidence(100);
}
