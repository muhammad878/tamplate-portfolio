// ============================================================
// main.js — Bundled & Mobile 60fps Optimized (works with file://)
// ============================================================

const isFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobileViewport = () => window.innerWidth <= 768;

// ── UTILS ────────────────────────────────────────────────────
function getTodayDate() {
    const now = new Date();
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    return now.toLocaleDateString('en-US', options).toUpperCase();
}

function copyToClipboard(text, onSuccess) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            if (typeof onSuccess === 'function') onSuccess();
        }).catch(err => console.error('Copy failed:', err));
    }
}

// ── DRAGGABLE BADGES (Zero scroll-blocking window touch listeners!) ──
function initDraggableBadges() {
    const badges = document.querySelectorAll('.hero-badge');
    if (!badges.length) return;

    // On touch/mobile devices, keep badges lightweight tap-bounce instead of hijacking scroll gestures
    if (!isFinePointer()) {
        badges.forEach(badge => {
            badge.style.cursor = 'pointer';
            badge.addEventListener('click', () => {
                badge.style.animation = 'none';
                badge.style.transition = 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)';
                badge.style.transform = 'scale(1.08) translate3d(0, -6px, 0)';
                setTimeout(() => {
                    badge.style.transform = '';
                    badge.style.transition = '';
                    badge.style.animation = '';
                }, 280);
            });
        });
        return;
    }

    // Desktop fine-pointer drag with dynamic listeners (attached ONLY while actively dragging)
    badges.forEach(badge => {
        let isDragging = false;
        let startX = 0, startY = 0;
        let currentX = 0, currentY = 0;
        let velX = 0, velY = 0;
        let lastX = 0, lastY = 0;
        let animId = null;

        function onPointerMove(e) {
            if (!isDragging) return;
            velX = e.clientX - lastX;
            velY = e.clientY - lastY;
            lastX = e.clientX;
            lastY = e.clientY;
            currentX = e.clientX - startX;
            currentY = e.clientY - startY;
            badge.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        }

        function onPointerUp() {
            if (!isDragging) return;
            isDragging = false;
            badge.style.cursor = 'grab';
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);

            const friction = 0.88;
            function momentum() {
                velX *= friction;
                velY *= friction;
                currentX += velX;
                currentY += velY;
                badge.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
                if (Math.abs(velX) > 0.4 || Math.abs(velY) > 0.4) {
                    animId = requestAnimationFrame(momentum);
                } else {
                    badge.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)';
                    badge.style.transform = 'translate3d(0, 0, 0)';
                    currentX = 0;
                    currentY = 0;
                    setTimeout(() => {
                        badge.style.transition = '';
                        badge.style.willChange = 'auto';
                        badge.style.zIndex = '';
                        badge.style.animation = '';
                    }, 480);
                }
            }
            animId = requestAnimationFrame(momentum);
        }

        badge.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            isDragging = true;
            startX = e.clientX - currentX;
            startY = e.clientY - currentY;
            lastX = e.clientX;
            lastY = e.clientY;
            velX = 0;
            velY = 0;
            badge.style.cursor = 'grabbing';
            badge.style.zIndex = '1000';
            badge.style.willChange = 'transform';
            badge.style.animation = 'none';
            badge.style.transition = 'none';
            if (animId) { cancelAnimationFrame(animId); animId = null; }
            window.addEventListener('pointermove', onPointerMove, { passive: true });
            window.addEventListener('pointerup', onPointerUp, { passive: true });
        });
    });
}

// ── NAVBAR & SMOOTH SCROLL ───────────────────────────────────
function initNavbar() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    function setMenuOpen(open) {
        if (!mobileMenu) return;
        mobileMenu.classList.toggle('menu-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            setMenuOpen(!mobileMenu.classList.contains('menu-open'));
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setMenuOpen(false));
        });
    }

    // Passive scroll handler with state guard (no redundant style writes)
    const nav = document.querySelector('nav.main-nav');
    const journeySection = document.getElementById('journey');
    const progressLine = document.getElementById('journey-progress-line');
    let navHasShadow = false;
    let scrollTicking = false;

    function onScrollFrame() {
        scrollTicking = false;
        const y = window.scrollY;

        if (nav) {
            const shouldShadow = y > 40;
            if (shouldShadow !== navHasShadow) {
                navHasShadow = shouldShadow;
                nav.style.boxShadow = shouldShadow ? '0 1px 4px rgba(0,0,0,0.08)' : 'none';
            }
        }

        if (journeySection && progressLine) {
            const rect = journeySection.getBoundingClientRect();
            const vh = window.innerHeight;
            const total = rect.height - vh * 0.35;
            if (total > 0) {
                const progress = Math.min(1, Math.max(0, (vh * 0.6 - rect.top) / total));
                progressLine.style.transform = `scaleY(${progress.toFixed(3)})`;
            }
        }
    }

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(onScrollFrame);
        }
    }, { passive: true });

    // Language Toggle (visual)
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        let isEn = true;
        const thumb = langBtn.firstElementChild;
        const flags = langBtn.querySelectorAll('span');
        langBtn.addEventListener('click', () => {
            isEn = !isEn;
            if (thumb) thumb.style.transform = isEn ? 'translateX(0)' : 'translateX(2.25rem)';
            if (flags[0]) {
                flags[0].style.opacity = isEn ? '1' : '0.4';
                flags[0].style.filter = isEn ? 'none' : 'grayscale(100%)';
            }
            if (flags[1]) {
                flags[1].style.opacity = isEn ? '0.4' : '1';
                flags[1].style.filter = isEn ? 'grayscale(100%)' : 'none';
            }
        });
    }

    // Smooth Anchor Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
            }
        });
    });

    // Wire up Hero "Scroll Down" & Profile Card "Hire Me"
    const scrollDownBtn = document.getElementById('scroll-down-btn');
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', () => {
            const about = document.getElementById('about');
            if (about) about.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        });
    }

    const hireBtn = document.querySelector('.pc-contact-btn');
    if (hireBtn) {
        hireBtn.addEventListener('click', () => {
            const contact = document.getElementById('contact');
            if (contact) contact.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        });
    }
}

// ── HOME PAGE ANIMATIONS (Mobile-First Smooth) ───────────────
function initHomePage() {
    const dateEl = document.getElementById('today-date');
    if (dateEl) dateEl.textContent = getTodayDate();

    initDraggableBadges();

    // Pause offscreen hero animations so scrolling down stays 60fps
    const heroEl = document.getElementById('home');
    let heroVisible = true;
    if (heroEl && 'IntersectionObserver' in window) {
        const heroObs = new IntersectionObserver((entries) => {
            heroVisible = entries[0].isIntersecting;
            heroEl.classList.toggle('hero-offscreen', !heroVisible);
        }, { threshold: 0.02 });
        heroObs.observe(heroEl);
    }

    // Scroll Reveal with temporary will-change & mobile-safe vertical motion
    const revealElements = document.querySelectorAll('[data-reveal]');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        revealElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    } else {
        const mobile = isMobileViewport();
        if (mobile) {
            revealElements.forEach(el => {
                el.style.transform = 'translate3d(0, 22px, 0)';
            });
        }

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const delay = mobile ? 0 : (parseInt(el.dataset.revealDelay, 10) || 0);
                const duration = mobile ? '0.52s' : '0.72s';

                el.style.willChange = 'opacity, transform';
                setTimeout(() => {
                    el.style.transition = `opacity ${duration} cubic-bezier(0.16, 1, 0.3, 1), transform ${duration} cubic-bezier(0.16, 1, 0.3, 1)`;
                    el.style.opacity = '1';
                    el.style.transform = 'translate3d(0, 0, 0)';

                    const cleanup = () => {
                        el.style.willChange = 'auto';
                        el.removeEventListener('transitionend', cleanup);
                    };
                    el.addEventListener('transitionend', cleanup);
                    setTimeout(cleanup, 900);
                }, delay);

                revealObserver.unobserve(el);
            });
        }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // Lightweight Code Typing (Single TextNode update — zero 600-span DOM bloat!)
    const codeText = `const INITIALIZE_SYSTEM = async () => { const Developer = { Name: "MUHAMMAD_JALALUDDIN", Origin: "Jepara_Indonesia", Focus: "Data_Science_&_Web_Engineering" }; await System.load("Python", "Pandas", "JavaScript", "HTML5", "CSS3", "Three.js"); return Developer.build({ accuracy: true, workflow: "Systematic", status: "OPEN_TO_WORK" }); }; // READY`;
    const codeContainer = document.getElementById('code-typing');
    if (codeContainer) {
        if (prefersReducedMotion()) {
            codeContainer.textContent = codeText;
        } else {
            const textSpan = document.createElement('span');
            const cursorSpan = document.createElement('span');
            cursorSpan.className = 'code-cursor';
            cursorSpan.textContent = '_';
            codeContainer.innerHTML = '';
            codeContainer.appendChild(textSpan);
            codeContainer.appendChild(cursorSpan);

            let idx = 0;
            let lastTime = 0;
            let pauseUntil = 0;
            const stepChars = isMobileViewport() ? 4 : 2;
            const intervalMs = isMobileViewport() ? 85 : 55;

            function tickTyping(now) {
                if (heroVisible && !document.hidden) {
                    if (now >= pauseUntil && now - lastTime >= intervalMs) {
                        lastTime = now;
                        if (idx < codeText.length) {
                            idx = Math.min(codeText.length, idx + stepChars);
                            textSpan.textContent = codeText.slice(0, idx);
                        } else {
                            idx = 0;
                            textSpan.textContent = '';
                            pauseUntil = now + 2600;
                        }
                    }
                }
                requestAnimationFrame(tickTyping);
            }
            requestAnimationFrame(tickTyping);
        }
    }

    // Desktop-only 3D Profile Card Tilt (rAF throttled, disabled on mobile touch)
    const cardWrapper = document.querySelector('.pc-card-wrapper');
    if (cardWrapper && isFinePointer() && !prefersReducedMotion()) {
        const card = cardWrapper.querySelector('.pc-card');
        let rafPending = false;
        let lastEvent = null;

        cardWrapper.addEventListener('mousemove', (e) => {
            lastEvent = e;
            if (rafPending) return;
            rafPending = true;
            requestAnimationFrame(() => {
                rafPending = false;
                if (!lastEvent) return;
                const rect = cardWrapper.getBoundingClientRect();
                const x = (lastEvent.clientX - rect.left) / rect.width;
                const y = (lastEvent.clientY - rect.top) / rect.height;
                cardWrapper.style.setProperty('--pointer-x', `${x * 100}%`);
                cardWrapper.style.setProperty('--pointer-y', `${y * 100}%`);
                cardWrapper.style.setProperty('--card-opacity', '1');
                cardWrapper.style.setProperty('--rotate-x', `${(x - 0.5) * 16}deg`);
                cardWrapper.style.setProperty('--rotate-y', `${(y - 0.5) * -16}deg`);
            });
        }, { passive: true });

        cardWrapper.addEventListener('mouseleave', () => {
            cardWrapper.style.setProperty('--card-opacity', '0');
            if (card) {
                card.style.transition = 'transform 0.5s ease';
                card.style.transform = 'translate3d(0, 0, 0) rotateX(0) rotateY(0)';
            }
        });
    }

    // Folder Toggle (lightweight single class toggle)
    document.querySelectorAll('.folder').forEach(folder => {
        folder.addEventListener('click', () => folder.classList.toggle('open'));
    });

    // Desktop-only 3D Project Image Tilt (rAF throttled, disabled on mobile touch)
    if (isFinePointer() && !prefersReducedMotion()) {
        document.querySelectorAll('[data-tilt]').forEach(img => {
            let rafId = null;
            img.addEventListener('mousemove', (e) => {
                if (rafId) return;
                rafId = requestAnimationFrame(() => {
                    rafId = null;
                    const rect = img.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width - 0.5;
                    const y = (e.clientY - rect.top) / rect.height - 0.5;
                    img.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
                });
            }, { passive: true });

            img.addEventListener('mouseleave', () => {
                img.style.transition = 'transform 0.45s ease';
                img.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
            });

            img.addEventListener('mouseenter', () => {
                img.style.transition = 'none';
            });
        });
    }

    // Copy Email
    const copyEmailBtn = document.getElementById('copy-email');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const emailSpan = copyEmailBtn.querySelector('span');
            const emailText = emailSpan ? emailSpan.textContent.trim() : 'muhdidin12@gmail.com';
            copyToClipboard(emailText, () => {
                if (emailSpan) {
                    const orig = emailSpan.textContent;
                    emailSpan.textContent = 'Copied!';
                    setTimeout(() => { emailSpan.textContent = orig; }, 2000);
                }
            });
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            const emailSpan = document.querySelector('#copy-email span');
            const targetEmail = emailSpan ? emailSpan.textContent.trim() : 'muhdidin12@gmail.com';
            const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
            window.open(mailto);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    if (document.getElementById('home')) {
        initHomePage();
    }
});
