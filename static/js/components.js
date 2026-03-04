/**
 * TradeVerse — Shared Components
 * Reusable UI components powered by psychology
 */

// ============================================================
//  CONFETTI CELEBRATION (Dopamine burst)
// ============================================================

function launchConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;

    const colors = ['#00D4FF', '#7C5CFF', '#00FF88', '#FFD700', '#FF8C42', '#FF3366'];
    const count = 60;

    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * 1 + 's';
        piece.style.animationDuration = (2 + Math.random() * 2) + 's';
        piece.style.width = (5 + Math.random() * 8) + 'px';
        piece.style.height = (5 + Math.random() * 8) + 'px';
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        container.appendChild(piece);
    }

    setTimeout(() => {
        container.innerHTML = '';
    }, 4000);
}


// ============================================================
//  RANK BADGE GENERATOR
// ============================================================

function createRankBadge(rank) {
    const configs = {
        diamond: { label: '\u2666 Diamond', class: 'rank-diamond' },
        platinum: { label: '\u2605 Platinum', class: 'rank-platinum' },
        gold: { label: '\u2605 Gold', class: 'rank-gold' },
        silver: { label: '\u2605 Silver', class: 'rank-silver' },
        bronze: { label: '\u2605 Bronze', class: 'rank-bronze' },
    };
    const cfg = configs[rank] || configs.bronze;
    return `<span class="rank-badge ${cfg.class}">${cfg.label}</span>`;
}


// ============================================================
//  PROFIT/LOSS DISPLAY (Psychology-aware)
// ============================================================

function createPnlBadge(amount) {
    const isPositive = amount >= 0;
    const cls = isPositive ? 'positive' : 'negative';
    const sign = isPositive ? '+' : '-';
    const formatted = Math.abs(amount).toLocaleString('en-IN');
    return `<span class="pnl-badge ${cls}">${sign}\u20B9${formatted}</span>`;
}

function createPnlText(amount) {
    const isPositive = amount >= 0;
    const cls = isPositive ? 'pnl-positive' : 'pnl-negative';
    const sign = isPositive ? '+' : '-';
    const formatted = Math.abs(amount).toLocaleString('en-IN');
    return `<span class="${cls}">${sign}\u20B9${formatted}</span>`;
}


// ============================================================
//  STAT CARD GENERATOR
// ============================================================

function createStatCard(label, value, change, isProfit, icon, delay) {
    const changeClass = isProfit ? 'up' : 'down';
    const cardClass = isProfit ? 'profit' : (isProfit === false ? 'loss' : '');
    const arrow = isProfit ? '\u2191' : '\u2193';
    const stagger = delay ? `stagger-${delay}` : '';

    return `
        <div class="stat-card ${cardClass} animate-fade-in ${stagger}">
            <div class="stat-icon" style="background:${isProfit ? 'var(--profit-dim)' : isProfit === false ? 'var(--loss-mild-dim)' : 'var(--primary-dim)'};color:${isProfit ? 'var(--profit)' : isProfit === false ? 'var(--loss-mild)' : 'var(--primary)'};">
                ${icon}
            </div>
            <div class="stat-label">${label}</div>
            <div class="stat-value ${isProfit ? 'profit' : isProfit === false ? 'loss' : ''}">${value}</div>
            ${change ? `<div class="stat-change ${changeClass}">${arrow} ${change}</div>` : ''}
        </div>
    `;
}


// ============================================================
//  MINI SPARKLINE (using Canvas)
// ============================================================

function drawSparkline(canvasId, data, color = '#00D4FF', height = 30) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const h = height;

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;

    ctx.clearRect(0, 0, width, h);
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;

    data.forEach((val, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = h - ((val - min) / range) * (h - 4) - 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });

    ctx.stroke();
}


// ============================================================
//  DISCIPLINE SCORE RING
// ============================================================

function createDisciplineRing(score, size = 80) {
    const circumference = 2 * Math.PI * 34;
    const offset = circumference - (score / 100) * circumference;
    const color = score >= 80 ? '#00FF88' : score >= 60 ? '#FFD700' : '#FF8C42';

    return `
        <div class="discipline-ring" style="width:${size}px;height:${size}px;">
            <svg width="${size}" height="${size}" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="6"/>
                <circle cx="40" cy="40" r="34" fill="none" stroke="${color}" stroke-width="6"
                    stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"
                    stroke-linecap="round" style="transition: stroke-dashoffset 1s ease-out;"/>
            </svg>
            <div class="value">${score}</div>
        </div>
    `;
}


// ============================================================
//  LIVE TICKER
// ============================================================

function initLiveTicker(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const activities = MOCK.liveActivity;
    const doubled = [...activities, ...activities];

    let html = '<div class="live-ticker-track">';
    doubled.forEach(text => {
        html += `
            <div class="ticker-item">
                <span style="color:var(--primary);">\u26A1</span>
                <span style="color:var(--text-secondary);font-size:0.8125rem;">${text}</span>
            </div>
        `;
    });
    html += '</div>';
    container.innerHTML = html;
}


// ============================================================
//  SIGNAL CONFIDENCE GAUGE (SVG)
// ============================================================

function createSignalGauge(confidence) {
    const angle = (confidence / 100) * 180;
    const color = confidence >= 75 ? '#00FF88' : confidence >= 50 ? '#FFD700' : '#FF8C42';
    const rad = (angle - 90) * (Math.PI / 180);
    const x = 60 + 45 * Math.cos(rad);
    const y = 60 + 45 * Math.sin(rad);
    const large = angle > 90 ? 1 : 0;

    return `
        <svg width="120" height="70" viewBox="0 0 120 70">
            <path d="M 15 60 A 45 45 0 0 1 105 60" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="8" stroke-linecap="round"/>
            <path d="M 15 60 A 45 45 0 ${large} 1 ${x} ${y}" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" style="transition: all 1s ease-out;"/>
            <text x="60" y="55" text-anchor="middle" fill="${color}" font-size="18" font-weight="700" font-family="var(--font-mono)">${confidence}%</text>
            <text x="60" y="68" text-anchor="middle" fill="var(--text-muted)" font-size="8" font-family="var(--font-body)">CONFIDENCE</text>
        </svg>
    `;
}


// ============================================================
//  POST CARD COMPONENT
// ============================================================

function createFeedPost(post) {
    const trader = MOCK.traders[post.traderIdx];
    let pnlCard = '';

    if (post.type === 'pnl' && post.pnl !== undefined) {
        const isPositive = post.pnl >= 0;
        pnlCard = `
            <div class="post-pnl-card ${isPositive ? '' : 'negative'}">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <div>
                        <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:4px;">Weekly P&L</div>
                        <div style="font-family:var(--font-mono);font-size:1.25rem;font-weight:700;color:${isPositive ? 'var(--profit)' : 'var(--loss-mild)'};">
                            ${isPositive ? '+' : '-'}\u20B9${Math.abs(post.pnl).toLocaleString('en-IN')}
                        </div>
                    </div>
                    <div style="font-family:var(--font-mono);font-size:0.875rem;color:${isPositive ? 'var(--profit)' : 'var(--loss-mild)'};">
                        ${isPositive ? '+' : ''}${post.pnlPercent}%
                    </div>
                </div>
            </div>
        `;
    }

    if (post.type === 'strategy') {
        pnlCard = `
            <div class="post-pnl-card">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <div>
                        <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:4px;">Strategy Shared</div>
                        <div style="font-family:var(--font-heading);font-size:1rem;font-weight:600;color:var(--primary);">${post.strategyName}</div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size:0.6875rem;color:var(--text-muted);">Win Rate</div>
                        <div style="font-family:var(--font-mono);font-weight:700;color:var(--profit);">${post.winRate}%</div>
                    </div>
                </div>
            </div>
        `;
    }

    const tags = post.tags ? post.tags.map(t => `<span class="tag">${t}</span>`).join(' ') : '';

    return `
        <div class="feed-post animate-fade-in">
            <div class="post-header">
                <div class="post-avatar">${trader.initials}</div>
                <div class="post-meta">
                    <div class="post-name">${trader.name} ${createRankBadge(trader.rank)}</div>
                    <div class="post-time">${post.timeAgo} \u00B7 ${trader.style}</div>
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            ${pnlCard}
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">${tags}</div>
            <div class="post-actions">
                <button class="post-action-btn fire" onclick="this.style.color='#FF6B35';">
                    \ud83d\udd25 <span>${post.likes}</span>
                </button>
                <button class="post-action-btn">
                    \ud83d\udcac <span>${post.comments}</span>
                </button>
                <button class="post-action-btn">
                    \ud83d\udd17 Share
                </button>
                ${post.type === 'strategy' ? '<button class="post-action-btn" style="color:var(--primary);">\ud83d\udcda Study Strategy</button>' : ''}
            </div>
        </div>
    `;
}


// ============================================================
//  LEADERBOARD ITEM
// ============================================================

function createLeaderboardItem(trader, index) {
    const rankIcons = ['\ud83e\udd47', '\ud83e\udd48', '\ud83e\udd49'];
    const rankDisplay = index < 3
        ? `<span class="leaderboard-rank top-3">${rankIcons[index]}</span>`
        : `<span class="leaderboard-rank">#${trader.rankNum}</span>`;

    return `
        <div class="leaderboard-item">
            ${rankDisplay}
            <div class="post-avatar" style="width:32px;height:32px;font-size:0.75rem;">${trader.initials}</div>
            <div style="flex:1;min-width:0;">
                <div style="font-size:0.8125rem;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${trader.name}</div>
                <div style="font-size:0.6875rem;color:var(--text-muted);">${trader.style}</div>
            </div>
            <div style="text-align:right;">
                <div style="font-family:var(--font-mono);font-size:0.75rem;font-weight:600;color:var(--profit);">${trader.sharpe.toFixed(2)}</div>
                <div style="font-size:0.6rem;color:var(--text-muted);">Sharpe</div>
            </div>
        </div>
    `;
}
