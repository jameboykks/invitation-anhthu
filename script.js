/* ============================================
   GRADUATION INVITATION - PREMIUM JAVASCRIPT
   ============================================ */

// ---- Wait for DOM ----
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initParticles();
    initTypingEffect();
    initNavigation();
    initCursorEffects();
    initCountdown();
    initCounters();
    initGallery();
    initTimeline();
    initMusic();
    initAOS();
    initGSAPAnimations();

    // Initialize Lucide icons
    if (window.lucide) {
        lucide.createIcons();
    }
});

/* ============================================
   LOADER
   ============================================ */
function initLoader() {
    const loader = document.getElementById('loader');

    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            // Trigger confetti after loader
            setTimeout(() => {
                launchConfetti();
            }, 300);
        }, 2200);
    });

    // Fallback: hide loader after 4s regardless
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 4000);
}

/* ============================================
   CONFETTI
   ============================================ */
function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#7c3aed', '#06b6d4', '#f43f5e', '#10b981', '#f97316', '#8b5cf6', '#fbbf24'];
    const confettiCount = 150;
    const confetti = [];

    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            w: Math.random() * 10 + 5,
            h: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 3 + 2,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.2,
            drift: (Math.random() - 0.5) * 2,
            opacity: 1,
        });
    }

    let frame = 0;
    const maxFrames = 200;

    function animate() {
        frame++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confetti.forEach(c => {
            c.y += c.speed;
            c.x += c.drift;
            c.angle += c.spin;
            if (frame > maxFrames - 60) {
                c.opacity -= 0.016;
            }

            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.angle);
            ctx.globalAlpha = Math.max(0, c.opacity);
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
            ctx.restore();
        });

        if (frame < maxFrames) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animate();
}

/* ============================================
   PARTICLES
   ============================================ */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.color = Math.random() > 0.5 ? '124, 58, 237' : '6, 182, 212';
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Mouse interaction
            if (mouse.x !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    this.x -= dx * 0.01;
                    this.y -= dy * 0.01;
                    this.opacity = Math.min(0.8, this.opacity + 0.02);
                }
            }

            // Wrap around
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
            ctx.fill();
        }
    }

    // Create particles
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(124, 58, 237, ${0.08 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        requestAnimationFrame(animate);
    }

    animate();
}

/* ============================================
   TYPING EFFECT
   ============================================ */
function initTypingEffect() {
    const el = document.getElementById('hero-typing');
    const phrases = [
        'Finally Graduated! 🎓',
        'Dreams Do Come True ✨',
        'The Hard Work Paid Off 💪',
        'Ready for the Next Chapter 🚀',
        'Let\'s Celebrate Together! 🎉'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    function type() {
        const current = phrases[phraseIndex];

        if (isDeleting) {
            el.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            el.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 80;
        }

        if (!isDeleting && charIndex === current.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500; // Pause before next phrase
        }

        setTimeout(type, typeSpeed);
    }

    setTimeout(type, 1500);
}

/* ============================================
   NAVIGATION
   ============================================ */
function initNavigation() {
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('nav-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu-link');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll handler
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Active section highlighting
        const sections = ['hero', 'journey', 'gallery', 'event', 'message'];
        let current = '';
        sections.forEach(id => {
            const section = document.getElementById(id);
            if (section) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 200) {
                    current = id;
                }
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile menu toggle
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ============================================
   CURSOR EFFECTS
   ============================================ */
function initCursorEffects() {
    const glow = document.getElementById('cursor-glow');
    const trail = document.getElementById('cursor-trail');

    // Only on non-touch devices
    if (window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;
        let trailX = 0, trailY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Interactive elements
        const interactiveEls = 'a, button, .gallery-item, .btn, .glass-card, .share-btn';
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest(interactiveEls)) {
                trail.classList.add('hovering');
            }
        });
        document.addEventListener('mouseout', (e) => {
            if (e.target.closest(interactiveEls)) {
                trail.classList.remove('hovering');
            }
        });

        function animateCursor() {
            // Smooth follow
            glowX += (mouseX - glowX) * 0.08;
            glowY += (mouseY - glowY) * 0.08;
            trailX += (mouseX - trailX) * 0.15;
            trailY += (mouseY - trailY) * 0.15;

            glow.style.transform = `translate(${glowX - 200}px, ${glowY - 200}px)`;
            trail.style.transform = `translate(${trailX - 10}px, ${trailY - 10}px)`;

            requestAnimationFrame(animateCursor);
        }
        animateCursor();
    }
}

/* ============================================
   COUNTDOWN
   ============================================ */
function initCountdown() {
    // Set graduation date (adjust as needed)
    const targetDate = new Date('2026-06-15T10:00:00');

    function update() {
        const now = new Date();
        const diff = targetDate - now;

        if (diff <= 0) {
            document.getElementById('countdown-days').textContent = '🎉';
            document.getElementById('countdown-hours').textContent = 'IT\'S';
            document.getElementById('countdown-minutes').textContent = 'TO';
            document.getElementById('countdown-seconds').textContent = 'DAY!';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        animateNumber('countdown-days', days);
        animateNumber('countdown-hours', hours);
        animateNumber('countdown-minutes', minutes);
        animateNumber('countdown-seconds', seconds);
    }

    function animateNumber(id, value) {
        const el = document.getElementById(id);
        const formatted = String(value).padStart(2, '0');
        if (el.textContent !== formatted) {
            el.style.transform = 'translateY(-5px)';
            el.style.opacity = '0.5';
            setTimeout(() => {
                el.textContent = formatted;
                el.style.transform = 'translateY(0)';
                el.style.opacity = '1';
            }, 150);
        }
    }

    update();
    setInterval(update, 1000);
}

/* ============================================
   COUNTER ANIMATION
   ============================================ */
function initCounters() {
    const counters = document.querySelectorAll('.counter-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                const suffix = el.dataset.suffix || '';
                const duration = 2000;
                const start = performance.now();

                function animate(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out cubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(eased * target);

                    el.textContent = current + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    } else {
                        el.textContent = target + suffix;
                    }
                }

                requestAnimationFrame(animate);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

/* ============================================
   GALLERY & LIGHTBOX
   ============================================ */
function initGallery() {
    const items = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    items.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('.gallery-img');
            const bg = img.style.background;
            lightboxImg.style.background = bg;
            lightboxImg.style.backgroundSize = 'cover';
            lightbox.classList.add('active');
        });
    });

    lightboxClose.addEventListener('click', (e) => {
        e.stopPropagation();
        lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
        }
    });
}

/* ============================================
   TIMELINE SCROLL FILL
   ============================================ */
function initTimeline() {
    const fill = document.getElementById('timeline-fill');
    const section = document.querySelector('.journey-section');

    if (!fill || !section) return;

    window.addEventListener('scroll', () => {
        const rect = section.getBoundingClientRect();
        const sectionHeight = section.offsetHeight;
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight && rect.bottom > 0) {
            const scrolled = (windowHeight - rect.top) / (sectionHeight + windowHeight);
            const percentage = Math.min(Math.max(scrolled * 100, 0), 100);
            fill.style.height = percentage + '%';
        }
    });
}

/* ============================================
   BACKGROUND MUSIC
   ============================================ */
function initMusic() {
    const toggle = document.getElementById('music-toggle');
    let audioCtx = null;
    let isPlaying = false;
    let oscillators = [];

    // Create ambient pad sound using Web Audio API
    function createAmbientSound() {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();

        const masterGain = audioCtx.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(audioCtx.destination);

        // Soft ambient chord
        const frequencies = [130.81, 164.81, 196.00, 261.63]; // C3 chord

        frequencies.forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.value = 0.05;
            osc.connect(gain);
            gain.connect(masterGain);
            osc.start();
            oscillators.push({ osc, gain });

            // Subtle vibrato
            const lfo = audioCtx.createOscillator();
            const lfoGain = audioCtx.createGain();
            lfo.frequency.value = 0.5 + i * 0.1;
            lfoGain.gain.value = 1;
            lfo.connect(lfoGain);
            lfoGain.connect(osc.frequency);
            lfo.start();
        });

        // Fade in
        masterGain.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 3);

        return masterGain;
    }

    let masterGain = null;

    toggle.addEventListener('click', () => {
        if (!audioCtx) {
            masterGain = createAmbientSound();
            isPlaying = true;
            toggle.classList.remove('muted');
        } else if (isPlaying) {
            masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
            isPlaying = false;
            toggle.classList.add('muted');
        } else {
            masterGain.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 1);
            isPlaying = true;
            toggle.classList.remove('muted');
        }
    });

    // Start muted
    toggle.classList.add('muted');
}

/* ============================================
   AOS INITIALIZATION
   ============================================ */
function initAOS() {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        disable: false,
    });
}

/* ============================================
   GSAP ANIMATIONS
   ============================================ */
function initGSAPAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero parallax
    gsap.to('.hero-bg-shapes', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
        }
    });

    // Float elements parallax
    gsap.utils.toArray('.float-el').forEach((el, i) => {
        gsap.to(el, {
            y: -100 - i * 30,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            }
        });
    });

    // Quote section
    gsap.from('.quote-section blockquote p', {
        scrollTrigger: {
            trigger: '.quote-section',
            start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
    });

    // Gallery items stagger
    gsap.utils.toArray('.gallery-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
            },
            scale: 0.9,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power2.out',
        });
    });

    // Event cards
    gsap.utils.toArray('.event-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.15,
            ease: 'power2.out',
        });
    });

    // Message card entrance
    gsap.from('.message-card', {
        scrollTrigger: {
            trigger: '.message-section',
            start: 'top 70%',
        },
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
    });
}

/* ============================================
   RSVP HANDLER
   ============================================ */
function handleRSVP(response) {
    const responseEl = document.getElementById('rsvp-response');
    const messages = {
        yes: "Amazing! Can't wait to see you there! 🎉",
        maybe: "Hope you can make it! You'll be missed if you can't! 💛",
    };

    responseEl.textContent = messages[response];
    responseEl.classList.add('visible');

    // Confetti on yes
    if (response === 'yes') {
        launchConfetti();
    }
}

/* ============================================
   SHARE FUNCTIONS
   ============================================ */
function shareOn(platform) {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent("I'm graduating! 🎓 You're invited to celebrate with me!");

    const urls = {
        twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        whatsapp: `https://wa.me/?text=${text}%20${url}`,
    };

    if (urls[platform]) {
        window.open(urls[platform], '_blank', 'width=600,height=400');
    }
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        const btn = document.querySelector('.share-btn:last-child');
        const original = btn.innerHTML;
        btn.innerHTML = '<span style="font-size:12px">Copied!</span>';
        btn.style.background = 'rgba(16, 185, 129, 0.3)';
        setTimeout(() => {
            btn.innerHTML = original;
            btn.style.background = '';
            if (window.lucide) lucide.createIcons();
        }, 2000);
    });
}

/* ============================================
   SOUND EFFECTS (subtle clicks)
   ============================================ */
document.addEventListener('click', (e) => {
    if (e.target.closest('a, button, .btn')) {
        playClickSound();
    }
});

function playClickSound() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 800;
        gain.gain.value = 0.03;
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
        // Silently fail on browsers without Web Audio
    }
}

/* ============================================
   RESIZE HANDLER
   ============================================ */
window.addEventListener('resize', () => {
    // Re-init AOS positions
    if (window.AOS) AOS.refresh();
});
