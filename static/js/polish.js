/**
 * TradeVerse — Premium Animations Engine
 * Particle system, 3D tilt, cursor glow, scroll reveals
 */

// ============================================================
//  PARTICLE BACKGROUND
// ============================================================

function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const particles = [];
    const PARTICLE_COUNT = 50;
    const colors = [
        'rgba(0, 212, 255, 0.3)',
        'rgba(124, 92, 255, 0.3)',
        'rgba(0, 255, 136, 0.2)',
        'rgba(255, 215, 0, 0.15)',
    ];

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.5 + 0.1;
            this.pulseSpeed = Math.random() * 0.02 + 0.005;
            this.pulse = Math.random() * Math.PI * 2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.pulse += this.pulseSpeed;
            this.opacity = (Math.sin(this.pulse) + 1) * 0.15 + 0.05;

            if (this.x < -10 || this.x > width + 10 ||
                this.y < -10 || this.y > height + 10) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    // Init particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }

    // Draw connections between nearby particles
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = 'rgba(0, 212, 255, 0.04)';
                    ctx.globalAlpha = 1 - dist / 150;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        drawConnections();
        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}


// ============================================================
//  3D CARD TILT EFFECT
// ============================================================

function initTiltCards() {
    const cards = document.querySelectorAll('.glass-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -3;
            const rotateY = ((x - centerX) / centerX) * 3;

            card.style.setProperty('--rx', rotateX + 'deg');
            card.style.setProperty('--ry', rotateY + 'deg');
            card.classList.add('tilt-active');
        });

        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
            card.classList.remove('tilt-active');
        });
    });
}


// ============================================================
//  SCROLL REVEAL ANIMATION
// ============================================================

function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Observe all glass cards and stat cards
    document.querySelectorAll('.glass-card, .stat-card, .feed-post').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.05}s`;
        observer.observe(el);
    });
}


// ============================================================
//  ANIMATED COUNTERS ON LOAD
// ============================================================

function initAnimatedValues() {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(el => {
        const text = el.textContent;
        // Parse number from text
        const match = text.match(/[\d,.]+/);
        if (match) {
            const target = parseFloat(match[0].replace(/,/g, ''));
            const prefix = text.substring(0, text.indexOf(match[0]));
            const suffix = text.substring(text.indexOf(match[0]) + match[0].length);

            el.style.animation = 'countUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        }
    });
}


// ============================================================
//  INITIALIZE ALL PREMIUM EFFECTS
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    // Slight delay for page load feel
    setTimeout(() => {
        initParticles();
        initTiltCards();
        initScrollReveal();
        initAnimatedValues();
    }, 100);
});
