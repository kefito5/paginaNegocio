/* ════════════════════════════════════════
   WEB NEGOCIO PRO — script.js
   ════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {

  /* ──────────────────────────────────────
     1. NAVBAR — scroll + mobile burger
     ────────────────────────────────────── */
  const navbar   = document.getElementById("navbar");
  const burger   = document.getElementById("nav-burger");
  const navLinks = document.getElementById("nav-links");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  burger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    // Animar las líneas del burger
    const spans = burger.querySelectorAll("span");
    const isOpen = navLinks.classList.contains("open");
    spans[0].style.transform = isOpen ? "translateY(7px) rotate(45deg)" : "";
    spans[1].style.opacity   = isOpen ? "0" : "1";
    spans[2].style.transform = isOpen ? "translateY(-7px) rotate(-45deg)" : "";
  });

  // Cerrar menú al hacer clic en un link
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      const spans = burger.querySelectorAll("span");
      spans[0].style.transform = "";
      spans[1].style.opacity   = "1";
      spans[2].style.transform = "";
    });
  });

  /* ──────────────────────────────────────
     2. REVEAL ON SCROLL
     ────────────────────────────────────── */
  const revealEls = document.querySelectorAll(".reveal, .reveal-right");

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = parseFloat(el.dataset.delay ?? 0) * 120;
        setTimeout(() => el.classList.add("visible"), delay);
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ──────────────────────────────────────
     3. SKILL BARS — about section
     ────────────────────────────────────── */
  const skillBars = document.querySelectorAll(".asm-bar");

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  skillBars.forEach(bar => barObserver.observe(bar));

  /* ──────────────────────────────────────
     4. SMOOTH SCROLL para nav links
     ────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  /* ──────────────────────────────────────
     5. FORMULARIO DE CONTACTO
     ────────────────────────────────────── */
  const form     = document.getElementById("contact-form");
  const submit   = document.getElementById("cf-submit");
  const feedback = document.getElementById("form-feedback");

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name    = document.getElementById("cf-name").value.trim();
    const email   = document.getElementById("cf-email").value.trim();
    const message = document.getElementById("cf-msg").value.trim();

    // Validaciones
    if (!name) {
      showFeedback("Por favor ingresa tu nombre.", "error");
      return;
    }
    if (!validateEmail(email)) {
      showFeedback("Por favor ingresa un correo válido.", "error");
      return;
    }
    if (!message) {
      showFeedback("Escribe tu mensaje antes de enviar.", "error");
      return;
    }

    // Simular envío (en producción conectar a Formspree, EmailJS, etc.)
    submit.textContent = "Enviando...";
    submit.disabled    = true;

    await new Promise(r => setTimeout(r, 1500)); // simular delay de red

    showFeedback("✓ Mensaje enviado. Te respondo pronto 🙌", "ok");
    form.reset();
    submit.textContent = "Enviar mensaje ✉️";
    submit.disabled    = false;
  });

  function showFeedback(msg, type) {
    feedback.textContent = msg;
    feedback.className   = "form-note" + (type === "error" ? " error" : "");

    if (type !== "error") {
      setTimeout(() => { feedback.textContent = ""; }, 5000);
    }
  }

  /* ──────────────────────────────────────
     6. CONTADOR ANIMADO en hero stats
     ────────────────────────────────────── */
  const hstatNums = document.querySelectorAll(".hstat-num");

  // No hay números puros para animar en este diseño,
  // pero dejamos el hook por si se agregan.

  /* ──────────────────────────────────────
     7. ACTIVE NAV LINK según scroll
     ────────────────────────────────────── */
  const sections = document.querySelectorAll("section[id]");
  const navLinkEls = document.querySelectorAll(".nav-link");

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          link.style.color = "";
          link.style.fontWeight = "";
          if (link.getAttribute("href") === `#${entry.target.id}`) {
            link.style.color = "var(--ink)";
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  /* ──────────────────────────────────────
     8. PARALLAX sutil en hero blobs
     ────────────────────────────────────── */
  const blob1 = document.querySelector(".blob-1");
  const blob2 = document.querySelector(".blob-2");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (blob1) blob1.style.transform = `translateY(${y * 0.15}px)`;
    if (blob2) blob2.style.transform = `translateY(${y * 0.08}px)`;
  }, { passive: true });

  /* ──────────────────────────────────────
     9. HOVER en service cards: glow sutil
     ────────────────────────────────────── */
  document.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 12;
      card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg) perspective(600px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  /* ──────────────────────────────────────
     10. TAB TITLE
     ────────────────────────────────────── */
  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden
      ? "👋 ¡Vuelve pronto! — KevinJEV"
      : "KevinJEV · Desarrollo Web";
  });

});