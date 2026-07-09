const navMobile = document.getElementById('nav-mobile');
const navOpenBtn = document.querySelector('.nav-open');
const navCloseBtn = document.querySelector('.nav-close');
const navLinks = document.querySelectorAll('.nav-link, .nav-link-mobile');
const about = document.getElementById('about');
const onde = document.querySelector('.onde');
const ondeBox = document.querySelector('.ondebox');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─── Position the wave transition above the About section ────────── */
const wavesPlacement = function () {
    if (!about || !ondeBox || !onde) return;
    const aboutTop = about.getBoundingClientRect().top + window.scrollY;
    ondeBox.style.top = aboutTop - parseFloat(getComputedStyle(onde).height) + 'px';
};

wavesPlacement();
window.addEventListener('resize', wavesPlacement);

/* ─── Mobile menu ───────────────────────────────────────────────── */
const menuAppearance = function () {
    if (navOpenBtn) {
        navOpenBtn.addEventListener('click', () => {
            navMobile.classList.add('nav-mobile-on');
        });
    }
    if (navCloseBtn) {
        navCloseBtn.addEventListener('click', () => {
            navMobile.classList.remove('nav-mobile-on');
        });
    }
};

/* ─── Smooth in-page navigation ─────────────────────────────────── */
const pageNavigation = function () {
    navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (!target) return;
            e.preventDefault();
            navMobile.classList.remove('nav-mobile-on');
            const targetY = target.getBoundingClientRect().top + window.scrollY - 90;
            window.scrollTo({ top: targetY, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    });
};

/* ─── Scroll reveal ─────────────────────────────────────────────── */
const initReveal = function () {
    const revealEls = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('in-view'));
        return;
    }
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );
    revealEls.forEach((el) => observer.observe(el));
};

/* ─── Hero signature: a Kaunas Old Town line illustration ──────────
   The skyline draws itself in on load, and drifts gently with the
   cursor for a touch of depth. */
const initKaunasIllustration = function () {
    const svg = document.getElementById('kaunas-illustration');
    if (!svg) return;

    if (!prefersReducedMotion) {
        const lines = Array.from(svg.querySelectorAll('.kv-line'));
        try {
            lines.forEach((line, i) => {
                let length = 300;
                try {
                    if (typeof line.getTotalLength === 'function') length = line.getTotalLength();
                } catch (err) {
                    length = 300;
                }
                line.style.transitionDelay = `${i * 22}ms`;
                line.style.strokeDasharray = length;
                line.style.strokeDashoffset = length;
            });
            // force a reflow so the browser registers the hidden state
            // before we animate it away, otherwise the transition is skipped
            void svg.getBoundingClientRect();
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    lines.forEach((line) => {
                        line.style.strokeDashoffset = '0';
                    });
                });
            });
        } catch (err) {
            // if the draw-in setup fails for any reason, never leave the
            // illustration stuck invisible — just show it plainly
            lines.forEach((line) => {
                line.style.strokeDasharray = '';
                line.style.strokeDashoffset = '0';
            });
        }
    }

    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    const wrapper = svg.closest('.hero-visual');
    const buildings = svg.querySelector('.kv-layer--buildings');
    const foreground = svg.querySelector('.kv-layer--foreground');
    if (!wrapper) return;

    wrapper.addEventListener('mouseleave', () => {
        if (buildings) buildings.style.transform = '';
        if (foreground) foreground.style.transform = '';
    });
};

const safeInit = function (fn, label) {
    try {
        fn();
    } catch (err) {
        console.error(`[portfolio] ${label} failed:`, err);
    }
};

safeInit(menuAppearance, 'menuAppearance');
safeInit(pageNavigation, 'pageNavigation');
safeInit(initReveal, 'initReveal');
safeInit(initKaunasIllustration, 'initKaunasIllustration');
