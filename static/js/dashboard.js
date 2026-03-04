/**
 * TradeVerse — Dashboard Page Logic
 * The Command Center
 */

document.addEventListener('DOMContentLoaded', () => {
    initStats();
    initLiveTicker('liveTicker');
    initEquityChart();
    initMarketPulse();
    initTradesTable();
    initStrategiesList();
    initDiscipline();
    initAchievements();
    initAIInsight();
});


function initStats() {
    const u = MOCK.currentUser;
    const grid = document.getElementById('statsGrid');
    if (!grid) return;

    grid.innerHTML = [
        createStatCard('Total P&L', '+\u20B9' + (u.totalPnl / 1000).toFixed(1) + 'K', '+12.4% this month', true, '\u20B9', 1),
        createStatCard("Today's P&L", '+\u20B9' + u.todayPnl.toLocaleString(), '+0.8%', true, '\u2191', 2),
        createStatCard('Win Rate', u.winRate + '%', '+3.2% vs last month', true, '\u2605', 3),
        createStatCard('Sharpe Ratio', u.sharpe.toFixed(2), 'Excellent', true, '\u26A1', 4),
    ].join('');
}


function initEquityChart() {
    const ctx = document.getElementById('equityChart');
    if (!ctx) return;

    const data = MOCK.equityCurve;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(d => d.month),
            datasets: [{
                data: data.map(d => d.value),
                borderColor: '#00D4FF',
                borderWidth: 2,
                fill: true,
                backgroundColor: (ctx) => {
                    const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 280);
                    gradient.addColorStop(0, 'rgba(0, 212, 255, 0.15)');
                    gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
                    return gradient;
                },
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#00D4FF',
                pointHoverBorderColor: '#fff',
                pointHoverBorderWidth: 2,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1A1F35',
                    titleColor: '#A0A8C0',
                    bodyColor: '#F0F2F8',
                    bodyFont: { family: "'JetBrains Mono', monospace", weight: '600' },
                    borderColor: 'rgba(0,212,255,0.2)',
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: (ctx) => '\u20B9' + ctx.raw.toLocaleString('en-IN')
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: '#5A6380', font: { size: 11, family: "'Inter', sans-serif" } },
                    border: { display: false },
                },
                y: {
                    grid: { color: 'rgba(255,255,255,0.03)' },
                    ticks: {
                        color: '#5A6380',
                        font: { size: 11, family: "'JetBrains Mono', monospace" },
                        callback: (v) => '\u20B9' + (v / 1000) + 'K'
                    },
                    border: { display: false },
                }
            },
            interaction: {
                intersect: false,
                mode: 'index',
            },
        }
    });
}


function initMarketPulse() {
    const container = document.getElementById('marketGrid');
    if (!container) return;

    container.innerHTML = MOCK.marketData.map((item, i) => {
        const isUp = item.change >= 0;
        const changeColor = isUp ? 'var(--profit)' : 'var(--loss-mild)';
        const arrow = isUp ? '\u25B2' : '\u25BC';

        return `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:var(--glass-bg);border-radius:var(--radius-md);border:1px solid var(--glass-border);">
                <div>
                    <div style="font-size:0.8125rem;font-weight:600;color:var(--text-primary);">${item.name}</div>
                    <div style="font-family:var(--font-mono);font-size:1.125rem;font-weight:700;color:var(--text-primary);margin-top:2px;">
                        ${item.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </div>
                </div>
                <div style="text-align:right;">
                    <div style="font-family:var(--font-mono);font-size:0.8125rem;font-weight:600;color:${changeColor};">
                        ${arrow} ${isUp ? '+' : ''}${item.change}%
                    </div>
                    <canvas id="spark-${i}" width="60" height="24" style="margin-top:4px;"></canvas>
                </div>
            </div>
        `;
    }).join('');

    // Draw sparklines after DOM update
    setTimeout(() => {
        MOCK.marketData.forEach((item, i) => {
            const color = item.change >= 0 ? '#00FF88' : '#FF8C42';
            drawSparkline(`spark-${i}`, item.sparkline, color, 24);
        });
    }, 100);
}


function initTradesTable() {
    const tbody = document.getElementById('tradesTable');
    if (!tbody) return;

    tbody.innerHTML = MOCK.tradeHistory.map(trade => {
        const isProfit = trade.pnl >= 0;
        const pnlColor = isProfit ? 'var(--profit)' : 'var(--loss-mild)';
        const adherenceIcon = trade.adherence ? '\u2705' : '\u26A0\uFE0F';

        return `
            <tr>
                <td><strong style="color:var(--text-primary);">${trade.stock}</strong></td>
                <td><span style="font-size:0.75rem;padding:2px 8px;border-radius:4px;background:${trade.side === 'LONG' ? 'var(--profit-dim)' : 'var(--loss-mild-dim)'};color:${trade.side === 'LONG' ? 'var(--profit)' : 'var(--loss-mild)'};">${trade.side}</span></td>
                <td class="mono">\u20B9${trade.entry.toLocaleString()}</td>
                <td class="mono">\u20B9${trade.exit.toLocaleString()}</td>
                <td class="mono">${trade.qty}</td>
                <td class="mono" style="color:${pnlColor};font-weight:600;">${isProfit ? '+' : '-'}\u20B9${Math.abs(trade.pnl).toLocaleString()}</td>
                <td><span class="tag" style="font-size:0.6875rem;">${trade.strategy}</span></td>
                <td style="text-align:center;">${adherenceIcon}</td>
            </tr>
        `;
    }).join('');
}


function initStrategiesList() {
    const container = document.getElementById('strategiesList');
    if (!container) return;

    container.innerHTML = MOCK.strategies.map(s => {
        const statusBadge = s.status === 'active'
            ? '<span style="color:var(--profit);font-size:0.6875rem;font-weight:600;">\u25CF Active</span>'
            : s.status === 'paused'
                ? '<span style="color:var(--loss-mild);font-size:0.6875rem;font-weight:600;">\u25CF Paused</span>'
                : '<span style="color:var(--text-muted);font-size:0.6875rem;font-weight:600;">\u25CF Draft</span>';

        const pnlColor = s.pnl >= 0 ? 'var(--profit)' : 'var(--loss-mild)';

        return `
            <div style="display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid var(--border);">
                <div style="width:4px;height:36px;background:${s.color};border-radius:2px;flex-shrink:0;"></div>
                <div style="flex:1;">
                    <div style="font-size:0.875rem;font-weight:600;color:var(--text-primary);">${s.name}</div>
                    <div style="font-size:0.6875rem;color:var(--text-muted);">${s.type} \u00B7 ${s.trades} trades</div>
                </div>
                <div style="text-align:right;">
                    <div style="font-family:var(--font-mono);font-size:0.8125rem;font-weight:600;color:${pnlColor};">${s.pnl >= 0 ? '+' : '-'}\u20B9${Math.abs(s.pnl / 1000).toFixed(1)}K</div>
                    <div style="font-size:0.6875rem;color:var(--text-muted);">WR: ${s.winRate}%</div>
                </div>
                <div>${statusBadge}</div>
            </div>
        `;
    }).join('');
}


function initDiscipline() {
    const ring = document.getElementById('disciplineRing');
    if (ring) {
        ring.innerHTML = createDisciplineRing(MOCK.currentUser.disciplineScore);
    }
}


function initAchievements() {
    const container = document.getElementById('achievementsRow');
    if (!container) return;

    container.innerHTML = MOCK.achievements.slice(0, 4).map(a => `
        <div class="achievement ${a.unlocked ? '' : 'locked'}">
            <div class="achievement-icon">${a.icon}</div>
            <div class="achievement-name">${a.name}</div>
        </div>
    `).join('');
}


function initAIInsight() {
    const el = document.getElementById('aiInsightText');
    if (!el) return;

    const insights = MOCK.aiInsights;
    let idx = 0;

    function showInsight() {
        el.style.opacity = '0';
        setTimeout(() => {
            el.textContent = insights[idx];
            el.style.opacity = '1';
            el.style.transition = 'opacity 0.5s';
            idx = (idx + 1) % insights.length;
        }, 300);
    }

    showInsight();
    setInterval(showInsight, 5000);
}
