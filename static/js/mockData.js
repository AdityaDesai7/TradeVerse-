/**
 * TradeVerse — Mock Data Layer
 * Comprehensive simulated data for the entire platform
 */

const MOCK = {
    // ============================================================
    //  CURRENT USER
    // ============================================================
    currentUser: {
        name: 'Aditya Desai',
        initials: 'AD',
        rank: 'gold',
        rankNumber: 47,
        sharpe: 1.82,
        winRate: 68.5,
        totalPnl: 284500,
        todayPnl: 4200,
        disciplineScore: 87,
        streak: 12,
        strategies: 5,
        followers: 234,
        following: 89,
        memberSince: 'Nov 2024',
        style: 'Momentum Hunter',
        totalTrades: 342,
    },

    // ============================================================
    //  TRADERS (Leaderboard + Social)
    // ============================================================
    traders: [
        { id: 1, name: 'Priya Sharma', initials: 'PS', rank: 'diamond', rankNum: 1, sharpe: 3.42, winRate: 78.2, pnl: 1850000, style: 'Swing Master', followers: 4521 },
        { id: 2, name: 'Rahul Mehta', initials: 'RM', rank: 'diamond', rankNum: 2, sharpe: 3.18, winRate: 75.0, pnl: 1620000, style: 'Scalp King', followers: 3890 },
        { id: 3, name: 'Ananya Iyer', initials: 'AI', rank: 'diamond', rankNum: 3, sharpe: 2.95, winRate: 72.8, pnl: 1340000, style: 'Trend Rider', followers: 3245 },
        { id: 4, name: 'Vikram Joshi', initials: 'VJ', rank: 'platinum', rankNum: 4, sharpe: 2.78, winRate: 71.4, pnl: 1120000, style: 'Options Wizard', followers: 2876 },
        { id: 5, name: 'Sneha Patel', initials: 'SP', rank: 'platinum', rankNum: 5, sharpe: 2.65, winRate: 69.8, pnl: 980000, style: 'Value Hunter', followers: 2340 },
        { id: 6, name: 'Arjun Reddy', initials: 'AR', rank: 'platinum', rankNum: 8, sharpe: 2.41, winRate: 68.2, pnl: 845000, style: 'Breakout Trader', followers: 1980 },
        { id: 7, name: 'Kavya Nair', initials: 'KN', rank: 'gold', rankNum: 15, sharpe: 2.12, winRate: 66.5, pnl: 620000, style: 'Mean Reverter', followers: 1456 },
        { id: 8, name: 'Rohan Gupta', initials: 'RG', rank: 'gold', rankNum: 28, sharpe: 1.95, winRate: 64.1, pnl: 445000, style: 'VWAP Warrior', followers: 987 },
        { id: 9, name: 'Deepa Krishna', initials: 'DK', rank: 'silver', rankNum: 62, sharpe: 1.45, winRate: 58.3, pnl: 185000, style: 'RSI Trader', followers: 543 },
        { id: 10, name: 'Amit Bhatt', initials: 'AB', rank: 'bronze', rankNum: 124, sharpe: 0.82, winRate: 52.1, pnl: 45000, style: 'Beginner', followers: 123 },
    ],

    // ============================================================
    //  SOCIAL FEED POSTS
    // ============================================================
    socialPosts: [
        {
            id: 1, traderIdx: 0, type: 'pnl',
            content: 'What a week! NIFTY gave beautiful setups on the 15min chart. My MA Crossover strategy nailed 4 out of 5 entries. The key was patience \u2014 waited for confirmation candle before entering.',
            pnl: 42800, pnlPercent: 4.2, timeAgo: '2h ago', likes: 234, comments: 18, tags: ['#SwingTrade', '#NIFTY']
        },
        {
            id: 2, traderIdx: 1, type: 'strategy',
            content: 'Sharing my RSI Divergence strategy that has been killing it in sideways markets. Entry when RSI shows bullish divergence on 1H chart with volume confirmation. Stop-loss at swing low.',
            strategyName: 'RSI Divergence Pro', winRate: 72, timeAgo: '5h ago', likes: 456, comments: 34, tags: ['#Strategy', '#RSI']
        },
        {
            id: 3, traderIdx: 2, type: 'analysis',
            content: 'BANKNIFTY looking weak at 48,200 resistance. If it breaks 47,800 support, we could see 47,200 quickly. My trend filter says stay cautious. No fresh longs until 48,400 break.',
            timeAgo: '8h ago', likes: 178, comments: 22, tags: ['#BANKNIFTY', '#Analysis']
        },
        {
            id: 4, traderIdx: 3, type: 'pnl',
            content: 'Took a loss today on RELIANCE. My strategy said exit at stop-loss and I followed it. Discipline > ego. Live to trade another day.',
            pnl: -8500, pnlPercent: -0.8, timeAgo: '1d ago', likes: 567, comments: 45, tags: ['#Discipline', '#RELIANCE']
        },
        {
            id: 5, traderIdx: 4, type: 'strategy',
            content: 'New strategy alert! VWAP + Volume Profile for intraday NIFTY. Works beautifully in trending days. Back-tested 6 months with 65% win rate and 2.3 R:R.',
            strategyName: 'VWAP Sniper', winRate: 65, timeAgo: '1d ago', likes: 312, comments: 28, tags: ['#Intraday', '#VWAP']
        },
        {
            id: 6, traderIdx: 5, type: 'hottake',
            content: 'Hot take: 90% of indicators are useless noise. All you need is Price Action + Volume + one momentum oscillator. Everything else is just confirmation bias in chart form.',
            timeAgo: '2d ago', likes: 892, comments: 67, tags: ['#HotTake', '#PriceAction']
        },
        {
            id: 7, traderIdx: 6, type: 'pnl',
            content: 'Small but consistent. Five trades this week, four winners. Total +\u20B918,400. My RSI mean-reversion setup on NIFTY 50 stocks is working like clockwork.',
            pnl: 18400, pnlPercent: 1.8, timeAgo: '2d ago', likes: 145, comments: 12, tags: ['#Consistency', '#MeanReversion']
        },
    ],

    // ============================================================
    //  TRADE HISTORY
    // ============================================================
    tradeHistory: [
        { stock: 'RELIANCE', entry: 2485.50, exit: 2542.30, qty: 40, pnl: 2272, side: 'LONG', strategy: 'MA Crossover', date: '28 Feb', adherence: true },
        { stock: 'TCS', entry: 3890.00, exit: 3845.00, qty: 25, pnl: -1125, side: 'LONG', strategy: 'Breakout', date: '28 Feb', adherence: true },
        { stock: 'INFY', entry: 1578.20, exit: 1612.80, qty: 60, pnl: 2076, side: 'LONG', strategy: 'RSI Reversion', date: '27 Feb', adherence: true },
        { stock: 'HDFC BANK', entry: 1685.00, exit: 1710.50, qty: 35, pnl: 892.50, side: 'LONG', strategy: 'VWAP', date: '27 Feb', adherence: false },
        { stock: 'NIFTY 50', entry: 22450, exit: 22380, qty: 50, pnl: -3500, side: 'LONG', strategy: 'MA Crossover', date: '26 Feb', adherence: true },
        { stock: 'BAJAJ FIN', entry: 7520, exit: 7695, qty: 10, pnl: 1750, side: 'LONG', strategy: 'Momentum', date: '26 Feb', adherence: true },
        { stock: 'WIPRO', entry: 485.30, exit: 478.50, qty: 100, pnl: -680, side: 'LONG', strategy: 'Breakout', date: '25 Feb', adherence: false },
        { stock: 'TATA STEEL', entry: 142.80, exit: 148.20, qty: 500, pnl: 2700, side: 'LONG', strategy: 'RSI Reversion', date: '25 Feb', adherence: true },
    ],

    // ============================================================
    //  STRATEGIES
    // ============================================================
    strategies: [
        { name: 'MA Crossover', type: 'Trend', winRate: 67, trades: 84, pnl: 124000, sharpe: 1.95, status: 'active', color: '#00D4FF' },
        { name: 'RSI Mean Reversion', type: 'Mean Rev', winRate: 63, trades: 68, pnl: 82000, sharpe: 1.72, status: 'active', color: '#7C5CFF' },
        { name: 'Breakout Hunter', type: 'Breakout', winRate: 52, trades: 45, pnl: 28500, sharpe: 1.15, status: 'active', color: '#00FF88' },
        { name: 'VWAP Momentum', type: 'Intraday', winRate: 71, trades: 120, pnl: 95000, sharpe: 2.1, status: 'paused', color: '#FFD700' },
        { name: 'Momentum Scanner', type: 'Momentum', winRate: 58, trades: 25, pnl: -4500, sharpe: 0.65, status: 'draft', color: '#FF8C42' },
    ],

    // ============================================================
    //  MARKET DATA
    // ============================================================
    marketData: [
        { name: 'NIFTY 50', value: 22485.60, change: +0.82, sparkline: [22100, 22200, 22150, 22300, 22250, 22400, 22350, 22485] },
        { name: 'SENSEX', value: 73890.45, change: +0.75, sparkline: [73200, 73400, 73300, 73500, 73450, 73700, 73650, 73890] },
        { name: 'BANK NIFTY', value: 47820.30, change: -0.32, sparkline: [48100, 48000, 47900, 47950, 47850, 47900, 47800, 47820] },
        { name: 'NIFTY IT', value: 35240.80, change: +1.24, sparkline: [34800, 34900, 35000, 34950, 35100, 35050, 35200, 35240] },
    ],

    // ============================================================
    //  EQUITY CURVE DATA (Monthly)
    // ============================================================
    equityCurve: [
        { month: 'Apr', value: 500000 },
        { month: 'May', value: 508000 },
        { month: 'Jun', value: 525000 },
        { month: 'Jul', value: 518000 },
        { month: 'Aug', value: 542000 },
        { month: 'Sep', value: 568000 },
        { month: 'Oct', value: 555000 },
        { month: 'Nov', value: 598000 },
        { month: 'Dec', value: 632000 },
        { month: 'Jan', value: 680000 },
        { month: 'Feb', value: 784500 },
    ],

    // ============================================================
    //  AI CHAT SCRIPT (Strategy Builder)
    // ============================================================
    chatScript: [
        { role: 'ai', text: "Welcome back, Aditya! I'm ready to build something powerful with you. Tell me your trading idea in plain English." },
        { role: 'user', text: "I want to buy when RSI goes below 30 and sell when it crosses above 70" },
        { role: 'ai', text: "Excellent choice! An RSI mean-reversion strategy \u2014 this works beautifully in range-bound markets.\n\nLet me set this up. First question: What timeframe do you prefer?\n\n\u2022 5 min (Scalping)\n\u2022 15 min (Intraday)\n\u2022 1 Hour (Swing)\n\u2022 Daily (Positional)" },
        { role: 'user', text: "15 minute timeframe" },
        { role: 'ai', text: "15-min \u2014 great for intraday! Now, what's your stop-loss preference?\n\nI recommend 1.5-2% for this timeframe based on historical volatility.\n\nSmart Default: 2% stop-loss" },
        { role: 'user', text: "Let's go with 2%" },
        { role: 'ai', text: "Perfect. And your profit target? Based on 5-year data for NIFTY 50 stocks:\n\n\u2022 3% target gives 67% win rate (R:R = 1.5)\n\u2022 4% target gives 58% win rate (R:R = 2.0)\n\u2022 5% target gives 48% win rate (R:R = 2.5)\n\nRecommended: 4% target for optimal risk-adjusted returns" },
        { role: 'user', text: "4% target" },
        { role: 'ai', text: "Last question: How much capital per trade?\n\nWith \u20b95,00,000 portfolio, I suggest:\n\u2022 Max 2% risk per trade = \u20b910,000\n\u2022 With 2% stop-loss = ~25 shares per entry\n\nThis ensures one bad trade never hurts more than 2% of your capital." },
        { role: 'user', text: "10,000 per trade max risk" },
        { role: 'ai', text: "Your strategy is ready!\n\nRSI Mean Reversion v1\n\u2022 Entry: RSI < 30 on 15-min\n\u2022 Exit: RSI > 70 or Target 4%\n\u2022 Stop Loss: 2%\n\u2022 Risk per trade: \u20b910,000\n\u2022 Expected Win Rate: 58%\n\u2022 Risk:Reward = 1:2\n\nName your strategy and hit Activate!" },
    ],

    // ============================================================
    //  ACHIEVEMENTS
    // ============================================================
    achievements: [
        { icon: '<i data-lucide="crosshair" style="width:20px;height:20px;color:var(--primary);"></i>', name: 'First Trade', desc: 'Executed your first trade', unlocked: true },
        { icon: '<i data-lucide="flame" style="width:20px;height:20px;color:#FF6B35;"></i>', name: '10-Day Streak', desc: 'Logged in 10 days straight', unlocked: true },
        { icon: '<i data-lucide="bar-chart-3" style="width:20px;height:20px;color:var(--primary);"></i>', name: 'Strategy Master', desc: 'Built 5 strategies', unlocked: true },
        { icon: '<i data-lucide="snowflake" style="width:20px;height:20px;color:#B9F2FF;"></i>', name: 'Ice Cold', desc: 'Followed strategy 100% for a week', unlocked: true },
        { icon: '<i data-lucide="trophy" style="width:20px;height:20px;color:var(--rank-gold);"></i>', name: 'Top 100', desc: 'Reached top 100 in rankings', unlocked: true },
        { icon: '<i data-lucide="gem" style="width:20px;height:20px;color:var(--accent);"></i>', name: 'Diamond Hands', desc: 'Held position to full target', unlocked: true },
        { icon: '<i data-lucide="sparkles" style="width:20px;height:20px;color:var(--rank-gold);"></i>', name: 'Wizard Status', desc: 'Reach Diamond tier', unlocked: false },
        { icon: '<i data-lucide="cpu" style="width:20px;height:20px;color:var(--primary);"></i>', name: 'AI Whisperer', desc: 'Build 10 AI strategies', unlocked: false },
    ],

    // ============================================================
    //  LIVE ACTIVITY (Social Proof Ticker)
    // ============================================================
    liveActivity: [
        'Priya Sharma booked \u20b942,800 profit on NIFTY',
        'New strategy trending: RSI Divergence Pro',
        'Rahul Mehta reached Diamond tier!',
        '847 traders online right now',
        'Vikram Joshi shared a new BANKNIFTY analysis',
        'Sneha Patel activated a new strategy',
        'Strategy of the Day: VWAP Sniper by Sneha Patel',
        'Arjun Reddy booked \u20b924,500 on TATA MOTORS',
    ],

    // ============================================================
    //  AI INSIGHTS (Per-User Behavioral Analysis)
    // ============================================================
    aiInsights: [
        'Your discipline score improved 8% this week \u2014 keep it up!',
        'You perform 40% better in morning sessions (9:30-11:00 AM)',
        'Your MA Crossover strategy has the highest win rate at 67%',
        'Suggestion: Your overtrading tends to happen on Tuesdays',
        'This month you followed your rules 87% of the time (up from 74%)',
    ],

    // ============================================================
    //  ADMIN DATA
    // ============================================================
    adminData: {
        totalUsers: 12847,
        activeToday: 3421,
        tradesToday: 18965,
        platformPnl: 4520000,
        clusters: [
            { name: 'Disciplined Snipers', pct: 12, count: 1542, avgSharpe: 2.45, color: '#00FF88' },
            { name: 'Steady Growers', pct: 28, count: 3597, avgSharpe: 1.65, color: '#00D4FF' },
            { name: 'FOMO Chasers', pct: 25, count: 3212, avgSharpe: 0.42, color: '#FF8C42' },
            { name: 'Revenge Traders', pct: 8, count: 1028, avgSharpe: -0.35, color: '#FF3366' },
            { name: 'Passive Observers', pct: 18, count: 2312, avgSharpe: 0.85, color: '#7C5CFF' },
            { name: 'New Explorers', pct: 9, count: 1156, avgSharpe: 0.15, color: '#FFD700' },
        ],
        topInsights: [
            'Top 5% of traders hold positions 3.2x longer than average',
            'FOMO Chasers lose 78% more on trending stocks than Disciplined Snipers',
            'Traders who use stop-losses consistently are 3.5x more profitable',
            'Morning traders (9:30-11:00 AM) outperform afternoon traders by 42%',
            'Strategies with back-test validation have 2.1x higher real-world performance',
        ],
    },

    // ============================================================
    //  STOCK SIGNALS (Trade Page)
    // ============================================================
    stockSignals: [
        { stock: 'RELIANCE', cmp: 2485.50, entry: 2478.00, target: 2577.00, stopLoss: 2428.00, qty: 40, confidence: 82, rr: '1:2', strategy: 'MA Crossover' },
        { stock: 'TCS', cmp: 3890.00, entry: 3875.00, target: 4030.00, stopLoss: 3797.00, qty: 25, confidence: 75, rr: '1:2', strategy: 'Breakout' },
        { stock: 'INFY', cmp: 1578.20, entry: 1565.00, target: 1628.00, stopLoss: 1534.00, qty: 60, confidence: 88, rr: '1:2', strategy: 'RSI Reversion' },
    ],
};
