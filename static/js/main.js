/**
 * TradeVerse — Main JavaScript
 * Global functionality: Command Bar, Sidebar, Theme
 */

// ============================================================
//  COMMAND BAR (Ctrl+K)
// ============================================================

function openCommandBar() {
    const overlay = document.getElementById('commandBarOverlay');
    const input = document.getElementById('commandBarInput');
    overlay.classList.add('active');
    setTimeout(() => input.focus(), 100);
}

function closeCommandBar() {
    const overlay = document.getElementById('commandBarOverlay');
    overlay.classList.remove('active');
    document.getElementById('commandBarInput').value = '';
    filterCommandResults('');
}

document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openCommandBar();
    }
    if (e.key === 'Escape') {
        closeCommandBar();
    }
});

document.getElementById('commandBarOverlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeCommandBar();
});

function filterCommandResults(query) {
    const items = document.querySelectorAll('.command-result-item');
    const q = query.toLowerCase();
    items.forEach(item => {
        const label = item.querySelector('.label').textContent.toLowerCase();
        item.style.display = label.includes(q) ? 'flex' : 'none';
    });
}

document.getElementById('commandBarInput')?.addEventListener('input', (e) => {
    filterCommandResults(e.target.value);
});


// ============================================================
//  SIDEBAR MOBILE TOGGLE
// ============================================================

const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });
}


// ============================================================
//  ANIMATED COUNTERS
// ============================================================

function animateCounter(element, target, duration = 1000, prefix = '', suffix = '') {
    const start = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = start + (target - start) * eased;
        
        if (target % 1 === 0) {
            element.textContent = prefix + Math.round(current).toLocaleString() + suffix;
        } else {
            element.textContent = prefix + current.toFixed(1) + suffix;
        }
        
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}


// ============================================================
//  UTILITY FUNCTIONS
// ============================================================

function formatCurrency(amount) {
    const abs = Math.abs(amount);
    const formatted = abs >= 100000 
        ? (abs / 100000).toFixed(2) + 'L'
        : abs >= 1000
            ? (abs / 1000).toFixed(1) + 'K' 
            : abs.toFixed(0);
    const sign = amount >= 0 ? '+' : '-';
    return sign + '\u20B9' + formatted;
}

function formatNumber(n) {
    return n.toLocaleString('en-IN');
}

function timeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
    if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
    return Math.floor(seconds / 86400) + 'd ago';
}

function getRandomColor() {
    const colors = ['#00D4FF', '#7C5CFF', '#00FF88', '#FF8C42', '#FF3366', '#FFD700'];
    return colors[Math.floor(Math.random() * colors.length)];
}


// ============================================================
//  RESPONSIVE CHECK
// ============================================================

function checkMobile() {
    const isMobile = window.innerWidth <= 768;
    const menuBtn = document.getElementById('menuToggle');
    if (menuBtn) {
        menuBtn.style.display = isMobile ? 'flex' : 'none';
    }
}

window.addEventListener('resize', checkMobile);
checkMobile();


console.log('%c TradeVerse ', 'background: linear-gradient(135deg, #00D4FF, #7C5CFF); color: white; font-size: 16px; font-weight: bold; padding: 8px 16px; border-radius: 4px;');
console.log('%c The only trading platform you will ever need.', 'color: #A0A8C0; font-size: 11px;');
