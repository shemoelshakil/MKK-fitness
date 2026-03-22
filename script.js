/* ============================================
   MKK Private Fitness Coach — Scripts
   Animations, interactions, micro-interactions
   Inspired by Bartos/Wavespace design language
   ============================================ */

// --- Wait for DOM ---
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCursor();
    initNav();
    initMobileMenu();
    initHeroAnimations();
    initScrollAnimations();
    initCounters();
    initFormInteractions();
    initSmoothScroll();
    initParallax();
    initMagneticButtons();
});

/* ============================================
   LOADER
   ============================================ */
function initLoader() {
    const loader = document.getElementById('loader');
    const progress = document.querySelector('.loader-progress');
    let width = 0;

    const interval = setInterval(() => {
        width += Math.random() * 15 + 5;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);

            setTimeout(() => {
                gsap.to(loader, {
                    yPercent: -100,
                    duration: 0.8,
                    ease: 'power3.inOut',
                    onComplete: () => {
                        loader.style.display = 'none';
                        document.body.style.overflow = '';
                        animateHeroIn();
                    }
                });
            }, 300);
        }
        progress.style.width = width + '%';
    }, 100);

    document.body.style.overflow = 'hidden';
}

/* ============================================
   CUSTOM CURSOR
   ============================================ */
function initCursor() {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');

    if (!cursor || !follower) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    let cursorRAF = null;
    let hasMoved = false;

    document.addEventListener('mousemove', () => { hasMoved = true; }, { once: true });

    function updateCursor() {
        if (!hasMoved) {
            cursorRAF = requestAnimationFrame(updateCursor);
            return;
        }
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        cursorX += dx * 0.2;
        cursorY += dy * 0.2;
        followerX += (mouseX - followerX) * 0.08;
        followerY += (mouseY - followerY) * 0.08;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';

        // Only keep looping if still moving significantly
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
            cursorRAF = requestAnimationFrame(updateCursor);
        }
    }

    document.addEventListener('mousemove', () => {
        if (!cursorRAF) {
            cursorRAF = requestAnimationFrame(updateCursor);
        }
    });

    // Scale on hover
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .service-card, .audience-card-inner, .results-card, .testimonial-card');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(3)';
            cursor.style.mixBlendMode = 'difference';
            follower.style.width = '50px';
            follower.style.height = '50px';
            follower.style.opacity = '0.3';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            follower.style.width = '36px';
            follower.style.height = '36px';
            follower.style.opacity = '0.5';
        });
    });
}

/* ============================================
   NAVIGATION
   ============================================ */
function initNav() {
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });
}

/* ============================================
   MOBILE MENU
   ============================================ */
function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');
    const links = menu.querySelectorAll('.mobile-link, .mobile-cta');

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        menu.classList.toggle('active');
        document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            menu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ============================================
   HERO ANIMATIONS
   ============================================ */
function initHeroAnimations() {
    // This sets up the timeline, actual playback happens after loader
}

function animateHeroIn() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to('.hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.8,
    })
    .to('.hero-word', {
        y: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power4.out',
    }, '-=0.4')
    .to('.hero-sub', {
        opacity: 1,
        y: 0,
        duration: 0.8,
    }, '-=0.5')
    .to('.hero-actions', {
        opacity: 1,
        y: 0,
        duration: 0.8,
    }, '-=0.5')
    .to('.hero-stats', {
        opacity: 1,
        y: 0,
        duration: 0.8,
    }, '-=0.4');
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */
function initScrollAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Reveal up animations
    const revealUpElements = document.querySelectorAll('.reveal-up');
    revealUpElements.forEach((el, i) => {
        gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
            delay: (i % 3) * 0.1, // Stagger within view
        });
    });

    // Section title reveals
    const revealTexts = document.querySelectorAll('.reveal-text');
    revealTexts.forEach(el => {
        gsap.to(el, {
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
    });

    // Service cards stagger
    gsap.utils.toArray('.service-card').forEach((card, i) => {
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
            delay: (i % 3) * 0.12,
        });
    });

    // Method steps progressive reveal
    gsap.utils.toArray('.method-step').forEach((step, i) => {
        gsap.to(step, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: step,
                start: 'top 85%',
            },
            delay: i * 0.15,
        });
    });

    // Audience cards
    gsap.utils.toArray('.audience-card').forEach((card, i) => {
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 88%',
            },
            delay: (i % 3) * 0.1,
        });
    });

    // Testimonial cards
    gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
            delay: (i % 3) * 0.12,
        });
    });

    // Marquee parallax speed
    gsap.to('.marquee-track', {
        xPercent: -5,
        ease: 'none',
        scrollTrigger: {
            trigger: '.marquee',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
        }
    });

    // Big CTA section
    gsap.to('.big-cta-inner', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.section-big-cta',
            start: 'top 75%',
        }
    });
}

/* ============================================
   COUNTERS
   ============================================ */
function initCounters() {
    const counters = document.querySelectorAll('.hero-stat-number');

    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-count'));
        const duration = 2000;
        const start = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased);

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    };

    // Trigger counters after hero animation
    setTimeout(() => {
        counters.forEach(counter => animateCounter(counter));
    }, 2500);
}

/* ============================================
   FORM INTERACTIONS
   ============================================ */
function initFormInteractions() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, textarea');

    // Floating label effect
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
    });

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');
        const originalContent = btn.innerHTML;

        btn.innerHTML = '<span>Sending...</span>';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        setTimeout(() => {
            btn.innerHTML = '<span>Message Sent!</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
            btn.style.background = '#22c55e';
            btn.style.opacity = '1';

            setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.disabled = false;
                btn.style.background = '';
                form.reset();
            }, 3000);
        }, 1500);
    });
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   PARALLAX EFFECTS
   ============================================ */
function initParallax() {
    // Hero background parallax
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const hero = document.querySelector('.hero-bg');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }, { passive: true });

    // Tilt effect on cards
    const tiltCards = document.querySelectorAll('.audience-card-inner, .results-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / centerY * -5;
            const rotateY = (x - centerX) / centerX * 5;

            card.style.transform = `translateY(-8px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) perspective(800px) rotateX(0) rotateY(0)';
        });
    });
}

/* ============================================
   MAGNETIC BUTTONS
   ============================================ */
function initMagneticButtons() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const buttons = document.querySelectorAll('.btn-primary, .nav-cta');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

/* ============================================
   INTERSECTION OBSERVER FOR SECTION LABELS
   ============================================ */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});
