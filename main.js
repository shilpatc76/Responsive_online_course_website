// ══════════════════════════════════════════
//  LEARNIFY — Main JS (Nav, Animations, UI)
// ══════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

    // ── Sticky Navbar ───────────────────────
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 20);
        }, { passive: true });
    }

    // ── Hamburger Menu ──────────────────────
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
        });
        mobileMenu.querySelectorAll('a, .btn').forEach(el => {
            el.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ── Scroll Reveal (Intersection Observer) ──
    initReveal();

    // ── Smooth scroll for anchor links ──────
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ── Testimonials Carousel ───────────────
    initTestimonialsCarousel();

    // ── Stats Counter Animation ─────────────
    initCounters();

    // ── Curriculum Accordion ────────────────
    initAccordion();

    // ── Tab System ──────────────────────────
    initTabs();

    // ── Newsletter form ──────────────────────
    initNewsletter();

    // ── Active nav link ──────────────────────
    setActiveNavLink();

    // ── Course pages ─────────────────────────
    if (typeof renderFeaturedCourses === 'function') renderFeaturedCourses();
    if (typeof renderAllCourses === 'function') { renderAllCourses(); initCategoryTabs(); initSearch(); }
    if (typeof initDetailPage === 'function') initDetailPage();

    // Init reveal after dynamic content
    setTimeout(initReveal, 100);
});

// ── Scroll Reveal ───────────────────────────
function initReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

// ── Testimonials Carousel ────────────────────
const TESTIMONIALS = [
    {
        text: "Learnify completely transformed my career. I went from a complete beginner to landing a full-stack developer job in just 8 months. The course quality is unmatched!",
        name: "Aisha Patel", role: "Full-Stack Developer @ Google", initials: "AP", stars: 5
    },
    {
        text: "The UI/UX design course was incredibly detailed and practical. I built a portfolio of 12 projects and got 3 job offers within weeks of completing the course.",
        name: "Tom Bergström", role: "Product Designer @ Spotify", initials: "TB", stars: 5
    },
    {
        text: "I've tried many online learning platforms but Learnify stands out for its expert instructors and community support. The ML course was mind-blowing!",
        name: "Maria González", role: "ML Engineer @ OpenAI", initials: "MG", stars: 5
    },
    {
        text: "The photography course helped me turn my hobby into a full-time business. The instructor's feedback was invaluable. 10/10 would recommend to anyone.",
        name: "James Okafor", role: "Freelance Photographer", initials: "JO", stars: 5
    },
    {
        text: "As a business owner, the digital marketing course gave me the exact skills I needed. My website traffic increased 340% in just 3 months!",
        name: "Yuki Tanaka", role: "Founder @ TechStartup", initials: "YT", stars: 5
    },
    {
        text: "The AWS DevOps course was comprehensive and up-to-date. I passed my certification exam on the first try. The hands-on labs are exceptional.",
        name: "Rahul Singh", role: "Cloud Architect @ Amazon", initials: "RS", stars: 5
    }
];

function initTestimonialsCarousel() {
    const track = document.getElementById('testimonials-track');
    const dotsContainer = document.getElementById('tNav-dots');
    const prevBtn = document.getElementById('tNav-prev');
    const nextBtn = document.getElementById('tNav-next');
    if (!track) return;

    // Render testimonials
    track.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-stars">${'★'.repeat(t.stars)}</div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${t.initials}</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');

    // Dots
    if (dotsContainer) {
        dotsContainer.innerHTML = TESTIMONIALS.map((_, i) =>
            `<div class="tNav-dot ${i === 0 ? 'active' : ''}" data-i="${i}"></div>`
        ).join('');
        dotsContainer.addEventListener('click', e => {
            const dot = e.target.closest('.tNav-dot');
            if (dot) goTo(parseInt(dot.dataset.i));
        });
    }

    let current = 0;
    let autoTimer;
    const perView = () => window.innerWidth <= 768 ? 1 : window.innerWidth <= 992 ? 2 : 3;
    const maxIndex = () => Math.max(0, TESTIMONIALS.length - perView());

    function goTo(index) {
        current = Math.max(0, Math.min(index, maxIndex()));
        const cardWidth = track.children[0]?.offsetWidth || 0;
        const gap = 28;
        track.style.transform = `translateX(-${current * (cardWidth + gap)}px)`;
        document.querySelectorAll('.tNav-dot').forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function startAuto() {
        autoTimer = setInterval(() => goTo(current >= maxIndex() ? 0 : current + 1), 5000);
    }
    function stopAuto() { clearInterval(autoTimer); }

    if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });
    track.addEventListener('mouseenter', stopAuto);
    track.addEventListener('mouseleave', startAuto);

    startAuto();
    window.addEventListener('resize', () => goTo(current));
}

// ── Counter Animation ────────────────────────
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseFloat(el.dataset.count);
            const suffix = el.dataset.suffix || '';
            const isDecimal = String(target).includes('.');
            const duration = 1800;
            const start = performance.now();

            function update(now) {
                const progress = Math.min((now - start) / duration, 1);
                const value = progress * target;
                el.textContent = (isDecimal ? value.toFixed(1) : Math.floor(value).toLocaleString()) + suffix;
                if (progress < 1) requestAnimationFrame(update);
            }
            requestAnimationFrame(update);
            observer.unobserve(el);
        });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
}

// ── Accordion ───────────────────────────────
function initAccordion() {
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.accordion-item');
            const body = item.querySelector('.accordion-body');
            const isOpen = item.classList.contains('open');

            // Close all
            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('open');
                i.querySelector('.accordion-body').classList.remove('open');
            });

            // Open clicked if it was closed
            if (!isOpen) {
                item.classList.add('open');
                body.classList.add('open');
            }
        });
    });
}

// ── Tab System ──────────────────────────────
function initTabs() {
    document.querySelectorAll('.tabs').forEach(tabGroup => {
        tabGroup.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const pane = btn.dataset.tab;
                tabGroup.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
                const target = document.getElementById(pane);
                if (target) target.classList.add('active');
            });
        });
    });
}

// ── Newsletter Form ──────────────────────────
function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const btn = form.querySelector('button');
        if (!input.value.trim()) return;
        btn.textContent = '✓ Subscribed!';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        input.disabled = true;
        setTimeout(() => {
            btn.textContent = 'Get Started Free';
            btn.style.background = '';
            input.value = '';
            input.disabled = false;
        }, 3000);
    });
}

// ── Active Nav Link ──────────────────────────
function setActiveNavLink() {
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
        const href = a.getAttribute('href');
        if (href === page || (page === '' && href === 'index.html')) {
            a.classList.add('active');
        }
    });
}

// ── Detail Page Init ─────────────────────────
function initDetailPage() {
    const params = new URLSearchParams(location.search);
    const id = parseInt(params.get('id')) || 1;
    const course = COURSES.find(c => c.id === id) || COURSES[0];

    // Fill dynamic content
    const setText = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
    const setHTML = (sel, val) => { const el = document.querySelector(sel); if (el) el.innerHTML = val; };
    const setStyle = (sel, prop, val) => { const el = document.querySelector(sel); if (el) el.style[prop] = val; };

    setText('#d-title', course.title);
    setText('#d-title2', course.title);
    setText('#d-instructor', course.instructor);
    setText('#d-instructor2', course.instructor);
    setText('#d-initials', course.instructorInitials);
    setText('#d-initials2', course.instructorInitials);
    setText('#d-rating', course.rating);
    setText('#d-reviews', `(${course.reviews.toLocaleString()} reviews)`);
    setText('#d-students', course.students.toLocaleString() + ' students');
    setText('#d-duration', course.duration);
    setText('#d-lessons', course.lessons + ' lessons');
    setText('#d-level', course.level);
    setText('#d-category', course.category);
    setText('#d-emoji', course.emoji);
    setText('#d-emoji2', course.emoji);
    setText('#d-description', course.description);

    const price = course.price === 0 ? 'Free' : `$${course.price}`;
    setText('#d-price', price);
    setText('#d-price2', course.price === 0 ? 'Free' : `$${course.price}`);
    setText('#d-original', course.price !== 0 ? `Was $${course.originalPrice}` : '');

    setStyle('#d-thumb', 'background', course.gradient);
    setStyle('#d-thumb2', 'background', course.gradient);

    // Stars
    setHTML('#d-stars', `<span class="stars">${'★'.repeat(Math.floor(course.rating))}</span>`);

    // Tags
    setHTML('#d-tags', course.tags.map(t => `<span class="badge badge-purple">${t}</span>`).join(' '));

    document.title = `${course.title} — Learnify`;

    // Open first accordion
    const firstItem = document.querySelector('.accordion-item');
    if (firstItem) {
        firstItem.classList.add('open');
        firstItem.querySelector('.accordion-body').classList.add('open');
    }
}
