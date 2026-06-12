'use strict';

/* ====================================================
   MAHREEN INDONESIA — Script 2026
   ==================================================== */

// ── 0. HERO CANVAS ANIMATION ──
function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Size canvas to match display
    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width  = rect.width  || 420;
        canvas.height = rect.height || 560;
    }
    resize();
    window.addEventListener('resize', () => { resize(); });

    const GOLD   = 'rgba(201,169,110,';
    const WHITE  = 'rgba(255,255,255,';

    // ─ Particles ─
    const PARTICLE_COUNT = 55;
    const particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
            x:    Math.random() * canvas.width,
            y:    Math.random() * canvas.height,
            r:    Math.random() * 2 + 0.5,
            vx:   (Math.random() - 0.5) * 0.4,
            vy:   (Math.random() - 0.5) * 0.4,
            op:   Math.random() * 0.5 + 0.2,
            gold: Math.random() > 0.4,
            pulse: Math.random() * Math.PI * 2,
        });
    }

    // ─ Rings ─
    const rings = [
        { r: 0,   maxR: 60,  speed: 0.004,  op: 0.25, phase: 0 },
        { r: 0,   maxR: 100, speed: 0.003,  op: 0.18, phase: 1.5 },
        { r: 0,   maxR: 140, speed: 0.0022, op: 0.12, phase: 3 },
        { r: 0,   maxR: 180, speed: 0.0015, op: 0.08, phase: 4.5 },
    ];
    rings.forEach(ring => { ring.r = ring.maxR * Math.random(); });

    // ─ Grid lines ─
    const GRID = 48;

    let frame = 0;
    let animId;

    function drawGrid() {
        ctx.strokeStyle = WHITE + '0.04)';
        ctx.lineWidth = 0.5;
        for (let x = 0; x < canvas.width; x += GRID) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += GRID) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
    }

    function drawRings(cx, cy) {
        rings.forEach(ring => {
            ring.r += ring.speed;
            if (ring.r > ring.maxR) ring.r = 0;
            const fade = Math.sin((ring.r / ring.maxR) * Math.PI);
            ctx.beginPath();
            ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
            ctx.strokeStyle = GOLD + (ring.op * fade) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
        });
    }

    function drawCore(cx, cy) {
        const pulse = 0.6 + 0.4 * Math.sin(frame * 0.025);
        // outer glow
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 50 * pulse);
        grad.addColorStop(0,   GOLD + '0.18)');
        grad.addColorStop(0.5, GOLD + '0.05)');
        grad.addColorStop(1,   GOLD + '0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 50 * pulse, 0, Math.PI * 2);
        ctx.fill();
        // inner dot
        ctx.beginPath();
        ctx.arc(cx, cy, 3 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = GOLD + '0.8)';
        ctx.fill();
    }

    function drawParticles() {
        particles.forEach(p => {
            p.pulse += 0.02;
            p.op = 0.2 + 0.3 * Math.abs(Math.sin(p.pulse));
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.gold
                ? GOLD + p.op + ')'
                : WHITE + (p.op * 0.5) + ')';
            ctx.fill();
        });
    }

    function drawConnections() {
        const MAX_DIST = 90;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const a = particles[i];
                const b = particles[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MAX_DIST) {
                    const alpha = (1 - dist / MAX_DIST) * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = GOLD + alpha + ')';
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function tick() {
        frame++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // background gradient
        const bg = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, 0,
            canvas.width / 2, canvas.height / 2, canvas.width * 0.8
        );
        bg.addColorStop(0,   'rgba(30,28,25,1)');
        bg.addColorStop(0.6, 'rgba(20,20,20,1)');
        bg.addColorStop(1,   'rgba(13,13,13,1)');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        drawGrid();
        drawConnections();
        drawParticles();

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        drawRings(cx, cy);
        drawCore(cx, cy);

        animId = requestAnimationFrame(tick);
    }

    tick();

    // Pause when not visible
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) cancelAnimationFrame(animId);
        else tick();
    });
}


// ── 2. NAVBAR ──
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// ── 3. MOBILE MENU ──
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    const overlay = document.getElementById('mobile-nav-overlay');
    if (!hamburger || !mobileNav || !overlay) return;

    function toggle(open) {
        hamburger.classList.toggle('open', open);
        mobileNav.classList.toggle('open', open);
        overlay.classList.toggle('open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    hamburger.addEventListener('click', () => toggle(!mobileNav.classList.contains('open')));
    overlay.addEventListener('click', () => toggle(false));

    document.querySelectorAll('.mob-link, .mob-cta-btn').forEach(el => {
        el.addEventListener('click', () => toggle(false));
    });
}

// ── 4. ACTIVE NAV LINK ──
function initActiveNav() {
    const sections = ['hero', 'about', 'ecosystem', 'cta'];
    const map = {};
    sections.forEach(id => {
        map[id] = document.getElementById('nav-' + (id === 'ecosystem' ? 'eco' : id));
    });

    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const key = e.target.id;
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                const link = map[key];
                if (link) link.classList.add('active');
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) io.observe(el);
    });
}

// ── 5. SMOOTH SCROLL ──
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || href === '#' || href === '#!') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;
            const top = target.getBoundingClientRect().top + window.scrollY - navH;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });
}

// ── 6. SCROLL REVEAL ──
function initReveal() {
    const items = document.querySelectorAll(
        '.eco-header, .testi-header, .cta-content, ' +
        '.section-label, .section-title-lg, .body-text, ' +
        '.value-list, .ab-bento, .about-right, ' +
        '.bento-card, .testi-card, .cta-form-panel, ' +
        '.cta-urgency, .cta-trust, .hero-stats-row'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const delay = parseFloat(entry.target.dataset.delay || 0);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay * 1000 + i * 60);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    items.forEach(el => {
        el.classList.add('fade-reveal');
        observer.observe(el);
    });

    // Stagger bento cards
    document.querySelectorAll('.bento-card').forEach((el, i) => {
        el.dataset.delay = (i * 0.08).toFixed(2);
    });

    // Stagger testi cards
    document.querySelectorAll('.testi-card').forEach((el, i) => {
        el.dataset.delay = (i * 0.1).toFixed(2);
    });

    // Stagger value items
    document.querySelectorAll('.value-item').forEach((el, i) => {
        el.dataset.delay = (i * 0.07).toFixed(2);
    });

    // Stagger ab-cards
    document.querySelectorAll('.ab-card').forEach((el, i) => {
        el.dataset.delay = (i * 0.07).toFixed(2);
    });
}

// ── 7. COUNTER ANIMATION ──
function countUp(el, duration = 2000) {
    const target = parseInt(el.dataset.target, 10);
    const start = performance.now();
    function update(now) {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 4); // ease-out-quart
        const val = Math.floor(ease * target);
        el.textContent = val.toLocaleString('id-ID');
        if (t < 1) requestAnimationFrame(update);
        else el.textContent = target.toLocaleString('id-ID');
    }
    requestAnimationFrame(update);
}

function initCounters() {
    const counters = document.querySelectorAll('[data-target]');
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => io.observe(c));
}

// ── 8. COUNTDOWN TIMER ──
function initCountdown() {
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 7);
    deadline.setHours(deadline.getHours() + 14);
    deadline.setMinutes(deadline.getMinutes() + 32);

    const els = {
        days: document.getElementById('cd-days'),
        hours: document.getElementById('cd-hours'),
        mins: document.getElementById('cd-mins'),
        secs: document.getElementById('cd-secs'),
    };

    if (!els.days) return;

    // Animate slots down
    const slotsEl = document.getElementById('slots-left');
    if (slotsEl) {
        let cur = 200, target = 148;
        const step = () => {
            if (cur > target) { cur--; slotsEl.textContent = cur; setTimeout(step, 25); }
        };
        step();
    }

    function pad(n) { return String(n).padStart(2, '0'); }

    function tick() {
        const diff = deadline - new Date();
        if (diff <= 0) {
            Object.values(els).forEach(e => { if (e) e.textContent = '00'; });
            return;
        }
        if (els.days)  els.days.textContent  = pad(Math.floor(diff / 864e5));
        if (els.hours) els.hours.textContent = pad(Math.floor((diff % 864e5) / 36e5));
        if (els.mins)  els.mins.textContent  = pad(Math.floor((diff % 36e5) / 6e4));
        if (els.secs)  els.secs.textContent  = pad(Math.floor((diff % 6e4) / 1e3));
    }

    setInterval(tick, 1000);
    tick();
}

// ── 9. BENTO CARD MOUSE GLOW ──
function initBentoGlow() {
    document.querySelectorAll('.bento-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const r = card.getBoundingClientRect();
            const x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
            const y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
            card.style.setProperty('--mx', x + '%');
            card.style.setProperty('--my', y + '%');
        });
    });
}

// ── 10. FORM VALIDATION ──
function initForm() {
    const form = document.getElementById('registration-form');
    const successEl = document.getElementById('form-success');
    const formPanel = document.getElementById('cta-form-panel');
    if (!form) return;

    const rules = {
        name:     { id: 'fullname', msg: 'Nama minimal 3 karakter', validate: v => v.trim().length >= 3 },
        email:    { id: 'email',    msg: 'Format email tidak valid',  validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
        city:     { id: 'city',     msg: 'Masukkan kota/provinsi',   validate: v => v.trim().length >= 2 },
        interest: { id: 'interest', msg: 'Pilih bidang minat kamu',  validate: v => v !== '' },
    };

    function setErr(key, msg) {
        const errEl = document.getElementById('err-' + key);
        const input = document.getElementById(rules[key]?.id || key);
        if (errEl) errEl.textContent = msg;
        if (input) input.classList.toggle('error', !!msg);
    }

    // Live clear
    Object.values(rules).forEach(r => {
        const el = document.getElementById(r.id);
        if (!el) return;
        el.addEventListener('input', () => {
            const key = Object.keys(rules).find(k => rules[k].id === r.id);
            if (key) setErr(key, '');
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        Object.entries(rules).forEach(([key, rule]) => {
            const el = document.getElementById(rule.id);
            const val = el ? el.value : '';
            if (!rule.validate(val)) {
                setErr(key, rule.msg);
                valid = false;
            } else {
                setErr(key, '');
            }
        });

        const agree = document.getElementById('agree');
        if (!agree?.checked) {
            setErr('agree', 'Setujui syarat & ketentuan terlebih dahulu');
            valid = false;
        } else {
            setErr('agree', '');
        }

        if (!valid) return;

        const btn = document.getElementById('btn-submit');
        const txt = document.getElementById('btn-submit-text');
        if (btn && txt) { btn.disabled = true; txt.textContent = 'Mendaftarkan...'; }

        setTimeout(() => {
            const cfpHeader = formPanel?.querySelector('.cfp-header');
            if (cfpHeader) cfpHeader.style.display = 'none';
            form.style.display = 'none';
            if (successEl) {
                successEl.style.display = 'flex';
                successEl.style.flexDirection = 'column';
                successEl.style.alignItems = 'center';
                launchConfetti();
            }
        }, 1600);
    });
}

// ── 11. CONFETTI ──
function launchConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    const colors = ['#C9A96E', '#E8C98A', '#FFFFFF', '#D4AF7A', 'rgba(201,169,110,0.5)'];
    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        const size = Math.random() * 8 + 4;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const dur = Math.random() * 1.5 + 1.2;
        const del = Math.random() * 0.8;
        p.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: ${Math.random() > 0.5 ? '50%' : '1px'};
            left: ${Math.random() * 100}%;
            top: 0;
            animation: confetti-fall ${dur}s ${del}s ease-in forwards;
            transform: rotate(${Math.random() * 360}deg);
        `;
        container.appendChild(p);
    }
    const style = document.createElement('style');
    style.textContent = `
        @keyframes confetti-fall {
            to { transform: translateY(250px) rotate(${Math.random() * 540}deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// ── 12. BACK TO TOP ──
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── 13. HERO IMAGE PARALLAX ──
function initParallax() {
    const frame = document.getElementById('hero-img-frame');
    if (!frame || window.matchMedia('(max-width: 768px)').matches) return;

    const hero = document.getElementById('hero');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroH = hero?.offsetHeight || window.innerHeight;
        if (scrolled < heroH) {
            frame.style.transform = `translateY(${scrolled * 0.08}px)`;
        }
    }, { passive: true });
}

// ── 14. HERO CARD TILT ──
function initTilt() {
    const frame = document.getElementById('hero-img-frame');
    if (!frame || window.matchMedia('(max-width: 768px)').matches) return;

    frame.addEventListener('mousemove', (e) => {
        const r = frame.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        frame.style.transform = `perspective(800px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    frame.addEventListener('mouseleave', () => {
        frame.style.transform = '';
        frame.style.transition = 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)';
        setTimeout(() => { frame.style.transition = ''; }, 600);
    });
}

// ── 15. MAGNETIC BUTTONS ──
function initMagnetic() {
    document.querySelectorAll('.btn-dark, .btn-submit, .nav-cta-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const r = btn.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const dx = (e.clientX - cx) * 0.2;
            const dy = (e.clientY - cy) * 0.2;
            btn.style.transform = `translate(${dx}px, ${dy}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

// ── 16. STAGGER CHILDREN ──
function staggerChildren(parentSelector, childSelector, baseDelay = 0.06) {
    document.querySelectorAll(parentSelector).forEach(parent => {
        parent.querySelectorAll(childSelector).forEach((child, i) => {
            child.style.transitionDelay = `${i * baseDelay}s`;
        });
    });
}

// ── 17. PREMIUM CUSTOM CURSOR ──
function initPremiumCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let isMoving = false;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (!isMoving) {
            dot.style.opacity = '1';
            ring.style.opacity = '1';
            isMoving = true;
        }

        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });

    // Smooth lerp animation for the outer ring
    function render() {
        const xp = 0.16; // interpolation factor
        ringX += (mouseX - ringX) * xp;
        ringY += (mouseY - ringY) * xp;

        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(render);
    }
    requestAnimationFrame(render);

    // Hover effect using event delegation for dynamic elements and broad coverage
    const hoverTargets = 'a, button, [role="button"], input, textarea, select, .pilar-card, .dir-card, .hstat, .testi-card, .btn-dark, .btn-ghost, .nav-cta-btn';
    
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverTargets)) {
            dot.classList.add('hovering');
            ring.classList.add('hovering');
        }
    });
    
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(hoverTargets)) {
            dot.classList.remove('hovering');
            ring.classList.remove('hovering');
        }
    });

    // Click effect
    document.addEventListener('mousedown', () => {
        dot.classList.add('clicking');
        ring.classList.add('clicking');
    });
    document.addEventListener('mouseup', () => {
        dot.classList.remove('clicking');
        ring.classList.remove('clicking');
    });

    // Hide when leaving viewport
    document.addEventListener('mouseleave', () => {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
        isMoving = false;
    });
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
    initHeroCanvas();
    initPremiumCursor();
    initNavbar();
    initMobileMenu();
    initActiveNav();
    initSmoothScroll();
    initReveal();
    initCounters();
    initCountdown();
    initBentoGlow();
    initForm();
    initBackToTop();
    initParallax();
    initTilt();
    initMagnetic();
    staggerChildren('.bento-grid', '.bento-card', 0.07);
    staggerChildren('.testi-track', '.testi-card', 0.1);
    staggerChildren('.value-list', '.value-item', 0.08);
});
