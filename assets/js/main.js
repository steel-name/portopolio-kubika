/* ═══════════════════════════════════════════════════════════
   KUBIKA — SHARED INTERACTIONS & DATA
═══════════════════════════════════════════════════════════ */

(function () {
  // ── Custom Cursor (desktop pointer only) ──
  const dot = document.getElementById('cur-dot');
  const ring = document.getElementById('cur-ring');
  if (dot && ring && window.matchMedia('(pointer: fine)').matches) {
    let mx = 0, my = 0, rx = 0, ry = 0, active = false;
    document.addEventListener('mousemove', (e) => {
      if (!active) {
        active = true;
        document.body.classList.add('custom-cursor-on');
        rx = e.clientX;
        ry = e.clientY;
      }
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });
    (function animRing() {
      if (active) {
        rx += (mx - rx) * 0.14;
        ry += (my - ry) * 0.14;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
      }
      requestAnimationFrame(animRing);
    })();
  }

  // ── Scroll Progress Bar ──
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.prepend(progressBar);

  // ── Navbar Scroll & Back-to-Top ──
  const navbar = document.getElementById('navbar');
  const backTop = document.getElementById('back-top');
  function onScroll() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0) {
      progressBar.style.width = Math.min(100, (window.scrollY / docHeight) * 100) + '%';
    }
    if (navbar && !navbar.classList.contains('navbar-light')) {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }
    if (backTop) {
      backTop.classList.toggle('show', window.scrollY > 420);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Mobile Hamburger Menu ──
  const ham = document.getElementById('ham');
  const mobNav = document.getElementById('mob-nav');
  if (ham && mobNav) {
    ham.addEventListener('click', () => {
      const isOpen = ham.classList.toggle('open');
      mobNav.classList.toggle('open', isOpen);
      ham.setAttribute('aria-expanded', String(isOpen));
    });
    mobNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        ham.classList.remove('open');
        mobNav.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobNav.classList.contains('open')) {
        ham.classList.remove('open');
        mobNav.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── Scroll Reveal & Stagger ──
  const revealEls = document.querySelectorAll('[data-reveal]');
  const staggerEls = document.querySelectorAll('[data-stagger]');

  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          revObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach((el) => revObs.observe(el));

    const staggerObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          Array.from(e.target.children).forEach((child, i) => {
            child.style.transitionDelay = Math.min(i * 0.06, 0.5) + 's';
          });
          staggerObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.06 });
    staggerEls.forEach((el) => staggerObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('revealed'));
    staggerEls.forEach((el) => el.classList.add('revealed'));
  }

  // ── Subtle 3D Tilt on Featured Cards (desktop pointer only) ──
  if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.project-card.featured, .story-card, .vision-box').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ── Initialize Lucide Icons ──
  if (window.lucide) {
    window.lucide.createIcons();
  }
})();
