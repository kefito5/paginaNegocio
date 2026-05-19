/* ════════════════════════════════════════
   KevinJEV · script.js · Ultra Pro
   ════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────
     1. CURSOR PERSONALIZADO
  ────────────────────────────────────── */
  const cursor = document.getElementById('cursor');
  const cursorTrail = document.getElementById('cursor-trail');

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Trail con lag suave
  (function animTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top = trailY + 'px';
    requestAnimationFrame(animTrail);
  })();

  document.querySelectorAll('a, button, .scard, .pcard').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '22px';
      cursor.style.height = '22px';
      cursorTrail.style.width = '56px';
      cursorTrail.style.height = '56px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '';
      cursor.style.height = '';
      cursorTrail.style.width = '';
      cursorTrail.style.height = '';
    });
  });

  /* ──────────────────────────────────────
     2. PARTÍCULAS EN CANVAS
  ────────────────────────────────────── */
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');

  let W, H, particles;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function createParticles(n) {
    return Array.from({ length: n }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random(),
    }));
  }
  particles = createParticles(80);

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);

    // Conectar partículas cercanas
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(145,217,2,${0.06 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Dibujar partículas
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(145,217,2,${p.a * 0.5})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  /* ──────────────────────────────────────
     3. NAVBAR
  ────────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('nav-burger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = burger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    spans[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
    spans[1].style.opacity = isOpen ? '0' : '1';
    spans[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.querySelectorAll('span').forEach((s, i) => {
        s.style.transform = '';
        s.style.opacity = '1';
      });
    });
  });

  /* ──────────────────────────────────────
     4. REVEAL ON SCROLL
  ────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-right');

  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = parseFloat(el.dataset.delay ?? 0) * 130;
      setTimeout(() => el.classList.add('visible'), delay);
      revealObs.unobserve(el);
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => revealObs.observe(el));

  /* ──────────────────────────────────────
     5. SKILL BARS — animación al entrar
  ────────────────────────────────────── */
  const skillBars = document.querySelectorAll('.acs-bar');

  const barObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        barObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  skillBars.forEach(b => barObs.observe(b));

  /* ──────────────────────────────────────
     6. GLOW EN SERVICE CARDS (mouse track)
  ────────────────────────────────────── */
  document.querySelectorAll('.scard').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');

      // Tilt sutil
      const tx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const ty = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      card.style.transform = `translateY(-4px) rotateX(${-ty}deg) rotateY(${tx}deg)`;
      card.style.perspective = '600px';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ──────────────────────────────────────
     7. SMOOTH SCROLL
  ────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    });
  });

  /* ──────────────────────────────────────
     8. ACTIVE NAV LINK
  ────────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const secObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinkEls.forEach(link => {
        const isActive = link.getAttribute('href') === '#' + entry.target.id;
        link.style.color = isActive ? 'var(--green)' : '';
      });
    });
  }, { threshold: 0.4 });

  sections.forEach(s => secObs.observe(s));

  /* ──────────────────────────────────────
     9. PARALLAX en hero grid
  ────────────────────────────────────── */
  const heroGrid = document.querySelector('.hero-grid-bg');
  window.addEventListener('scroll', () => {
    if (heroGrid) heroGrid.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }, { passive: true });

  /* ──────────────────────────────────────
     10. FORMULARIO
  ────────────────────────────────────── */
  const form = document.getElementById('contact-form');
  const submit = document.getElementById('cf-submit');
  const feedback = document.getElementById('form-feedback');

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();

      const name = document.getElementById('cf-name').value.trim();
      const email = document.getElementById('cf-email').value.trim();
      const message = document.getElementById('cf-msg').value.trim();

      if (!name) return showFeedback('Por favor ingresa tu nombre.', 'error');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showFeedback('Correo inválido.', 'error');
      if (!message) return showFeedback('Escribe tu mensaje.', 'error');

      submit.textContent = 'Enviando...';
      submit.disabled = true;

      await new Promise(r => setTimeout(r, 1500));

      showFeedback('✓ Mensaje enviado. Te respondo pronto 🙌', 'ok');
      form.reset();
      submit.innerHTML = 'Enviar mensaje <span class="btn-arrow">✉</span>';
      submit.disabled = false;
    });
  }

  function showFeedback(msg, type) {
    feedback.textContent = msg;
    feedback.className = 'form-note' + (type === 'error' ? ' error' : '');
    if (type !== 'error') setTimeout(() => { feedback.textContent = ''; }, 5000);
  }

  /* ──────────────────────────────────────
     11. TAB TITLE
  ────────────────────────────────────── */
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden
      ? '👀 ¡Vuelve pronto! — KevinJEV'
      : 'KevinJEV · Dev';
  });

  /* ──────────────────────────────────────
     12. GLITCH EFFECT en hero title hover
  ────────────────────────────────────── */
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    heroTitle.addEventListener('mouseenter', () => {
      heroTitle.classList.add('glitch-active');
      setTimeout(() => heroTitle.classList.remove('glitch-active'), 600);
    });
  }

  /* ──────────────────────────────────────
     13. INPUT FOCUS — neon label
  ────────────────────────────────────── */
  document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(input => {
    input.addEventListener('focus', () => {
      const label = input.previousElementSibling;
      if (label && label.tagName === 'LABEL') label.style.color = 'var(--green)';
    });
    input.addEventListener('blur', () => {
      const label = input.previousElementSibling;
      if (label && label.tagName === 'LABEL') label.style.color = '';
    });
  });

});