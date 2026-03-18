/* =============================================
   MAIN.JS — Interacciones generales
   Hey Wappa! Landing Page
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ─── 1. NAVBAR: scroll effect + hamburger ───────────────────────────────

  const navbar     = document.querySelector('.navbar');
  const hamburger  = document.querySelector('.navbar__hamburger');
  const mobileMenu = document.querySelector('.navbar__mobile-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
    });

    // Cerrar menú al hacer click en un link
    mobileMenu.querySelectorAll('.navbar__link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ─── 2. SCROLL REVEAL ───────────────────────────────────────────────────

  const revealElements = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = el.dataset.delay || 0;
        setTimeout(() => {
          el.classList.add('is-visible');
        }, delay);
        revealObserver.unobserve(el);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ─── 3. FILTROS DE PRODUCTOS ─────────────────────────────────────────────

  const filterBtns = document.querySelectorAll('.productos__filter-btn');
  const productCards = document.querySelectorAll('.producto-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Actualizar botón activo
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      productCards.forEach(card => {
        const category = card.dataset.category;
        const match = filter === 'todo' || category === filter;

        if (match) {
          card.style.opacity    = '1';
          card.style.transform  = 'scale(1)';
          card.style.display    = 'block';
        } else {
          card.style.opacity    = '0.3';
          card.style.transform  = 'scale(0.96)';
        }
      });
    });
  });

  // ─── 4. WISHLIST: toggle corazón ─────────────────────────────────────────

  const wishBtns = document.querySelectorAll('.producto-card__wish');

  wishBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = btn.classList.toggle('active');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = isActive ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
        icon.style.color = isActive ? 'var(--pink)' : '';
      }
      btn.style.transform = 'scale(1.3)';
      setTimeout(() => { btn.style.transform = ''; }, 250);
    });
  });

  // ─── 5. FORMULARIO DE CONTACTO ───────────────────────────────────────────

  const form = document.querySelector('.contacto__form');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = form.querySelector('.form-submit');
      const originalText = btn.innerHTML;

      btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> ¡Mensaje enviado!';
      btn.disabled  = true;
      btn.style.background = '#7de8c8';
      btn.style.borderColor = '#7de8c8';

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled  = false;
        btn.style.background = '';
        btn.style.borderColor = '';
        form.reset();
      }, 3000);
    });
  }

  // ─── 6. CONTADORES ANIMADOS (hero stats) ─────────────────────────────────

  const counters = document.querySelectorAll('[data-counter]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target   = parseFloat(el.dataset.counter);
    const suffix   = el.dataset.suffix || '';
    const duration = 1800;
    const start    = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease     = 1 - Math.pow(1 - progress, 3);
      const value    = Math.round(target * ease);

      el.textContent = value + suffix;

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ─── 7. SMOOTH SCROLL para links internos ────────────────────────────────

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80; // altura del navbar
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── 8. CURSOR personalizado (opcional, desactivado en mobile) ───────────

  if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-dot';
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let curX = 0, curY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      curX += (mouseX - curX) * 0.15;
      curY += (mouseY - curY) * 0.15;
      cursor.style.transform = `translate(${curX - 6}px, ${curY - 6}px)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Agrandar en hover de botones y cards
    const hoverTargets = document.querySelectorAll('a, button, .producto-card, .testimonio-card, .contacto__red');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('cursor-dot--hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-dot--hover'));
    });
  }

});
