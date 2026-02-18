/* ============================================================
   PUNNAM HEMANTH — PORTFOLIO JAVASCRIPT
   script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ───────────────────────────────────────── */
  const dot  = document.getElementById('dot');
  const ring = document.getElementById('ring');

  if (dot && ring && window.innerWidth > 768) {
    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top  = my + 'px';
    });

    function animateRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Enlarge cursor on interactive elements
    const hoverTargets = document.querySelectorAll(
      'a, button, .project-card, .ach-card, .cert-item, .tag, .btn-primary, .btn-ghost'
    );

    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.style.width   = '60px';
        ring.style.height  = '60px';
        ring.style.opacity = '0.3';
        dot.style.transform = 'translate(-50%,-50%) scale(1.8)';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width   = '36px';
        ring.style.height  = '36px';
        ring.style.opacity = '0.6';
        dot.style.transform = 'translate(-50%,-50%) scale(1)';
      });
    });
  }

  /* ── SCROLL REVEAL ───────────────────────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── LANGUAGE BARS ───────────────────────────────────────── */
  const langObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.lang-fill').forEach(bar => {
          // Small delay so the reveal animation plays first
          setTimeout(() => {
            bar.style.width = bar.dataset.width;
          }, 400);
        });
        langObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const aboutSection = document.getElementById('about');
  if (aboutSection) langObserver.observe(aboutSection);

  /* ── ACTIVE NAV HIGHLIGHT ────────────────────────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');
  const navbar    = document.getElementById('navbar');

  function updateNav() {
    // Scrolled state (compact nav)
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight active section link
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 140) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav(); // run on load

  /* ── MOBILE HAMBURGER MENU ───────────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobLinks   = document.querySelectorAll('.mob-link');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      // Prevent body scroll when menu is open
      document.body.style.overflow =
        mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    mobLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── SMOOTH SCROLL FOR ALL # LINKS ──────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── TYPING EFFECT ON HERO BADGE ────────────────────────── */
  const badge = document.querySelector('.hero-badge');
  if (badge) {
    const originalText = 'Available for opportunities';
    const prefix = ''; // badge already has dot via CSS sibling
    let i = 0;

    // Find the text node after the badge-dot span
    const textNode = [...badge.childNodes].find(n => n.nodeType === 3);
    if (textNode) {
      textNode.textContent = '';
      const type = setInterval(() => {
        textNode.textContent = originalText.slice(0, i);
        i++;
        if (i > originalText.length) clearInterval(type);
      }, 55);
    }
  }

  /* ── PROJECT CARD TILT ───────────────────────────────────── */
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -4;
      const rotateY = ((x - cx) / cx) * 4;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
      card.style.transition = 'transform 0.5s cubic-bezier(.23,1,.32,1)';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s';
    });
  });

  /* ── YEAR IN FOOTER ──────────────────────────────────────── */
  const footerYear = document.querySelector('footer div');
  if (footerYear) {
    const year = new Date().getFullYear();
    footerYear.textContent = `© ${year} Punnam Hemanth — All rights reserved`;
  }

});
