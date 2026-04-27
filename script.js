// ===========================
// K.R.P. Silks — Kanchipuram
// Premium Silk Saree Store — Interactive JS
// ===========================

document.addEventListener('DOMContentLoaded', () => {

  // --- Cursor glow effect ---
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorGlow.classList.add('active');
    });

    document.addEventListener('mouseleave', () => {
      cursorGlow.classList.remove('active');
    });

    function animateGlow() {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
      requestAnimationFrame(animateGlow);
    }
    animateGlow();
  }

  // --- Navbar scroll effect ---
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // --- Active nav link on scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-links a');

  const updateActiveLink = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinksAll.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // --- Mobile navigation ---
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  const toggleNav = () => {
    navLinks.classList.toggle('active');
    navOverlay.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
      icon.className = 'fas fa-times';
      document.body.style.overflow = 'hidden';
    } else {
      icon.className = 'fas fa-bars';
      document.body.style.overflow = '';
    }
  };

  hamburger.addEventListener('click', toggleNav);
  navOverlay.addEventListener('click', toggleNav);

  // Close nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        toggleNav();
      }
    });
  });

  // --- Hero particles (gold silk threads) ---
  const particlesContainer = document.getElementById('heroParticles');
  if (particlesContainer) {
    const colors = ['#d4a853', '#e8c87a', '#c0392b', '#b8912e', '#f5d89a'];
    for (let i = 0; i < 40; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (5 + Math.random() * 5) + 's';
      const size = 1.5 + Math.random() * 3;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.opacity = '0';
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      particlesContainer.appendChild(particle);
    }
  }

  // --- Intersection Observer for animations ---
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('stagger-reveal')) {
          const siblings = entry.target.parentElement.querySelectorAll('.stagger-reveal');
          const idx = Array.from(siblings).indexOf(entry.target);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, idx * 120);
        } else {
          entry.target.classList.add('visible');
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    '.fade-in-up, .fade-in, .reveal-left, .reveal-right, .reveal-up, .stagger-reveal'
  );
  animatedElements.forEach(el => observer.observe(el));

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // --- Subtle tilt on collection cards ---
  const collectionCards = document.querySelectorAll('.collection-card');
  collectionCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 40;
      const rotateY = (centerX - x) / 40;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // --- Hero h1 entrance animation ---
  const heroH1 = document.querySelector('.hero-content h1');
  if (heroH1) {
    heroH1.style.opacity = '0';
    heroH1.style.transform = 'translateY(20px)';
    setTimeout(() => {
      heroH1.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      heroH1.style.opacity = '1';
      heroH1.style.transform = 'translateY(0)';
    }, 200);
  }

  // --- Parallax on hero radial ---
  window.addEventListener('scroll', () => {
    const radial = document.querySelector('.hero-radial');
    if (radial) {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        radial.style.transform = `translateX(-50%) translateY(${scrolled * 0.3}px)`;
      }
    }
  }, { passive: true });

  // --- Store open/closed status ---
  const storeStatusEl = document.getElementById('storeStatus');
  const statusDot = document.querySelector('.status-dot-green');
  if (storeStatusEl) {
    const now = new Date();
    const hours = now.getHours();
    // Store is open 10 AM to 9 PM
    if (hours >= 10 && hours < 21) {
      storeStatusEl.textContent = 'Open Now';
      storeStatusEl.style.color = '#22c55e';
      if (statusDot) statusDot.style.background = '#22c55e';
    } else {
      storeStatusEl.textContent = 'Closed Now';
      storeStatusEl.style.color = '#ef4444';
      if (statusDot) {
        statusDot.style.background = '#ef4444';
        statusDot.style.animation = 'none';
      }
    }
  }

  // --- Counter animation for stats ---
  const statNumbers = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent;

        // Only animate pure numbers
        const numMatch = text.match(/^([\d.]+)/);
        if (numMatch) {
          const target = parseFloat(numMatch[1]);
          const suffix = text.replace(numMatch[1], '');
          const isFloat = text.includes('.');
          const duration = 1500;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = target * easeOut;

            if (isFloat) {
              el.textContent = current.toFixed(1) + suffix;
            } else {
              el.textContent = Math.floor(current) + suffix;
            }

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              el.textContent = text; // Restore original text
            }
          }

          requestAnimationFrame(updateCounter);
        }

        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

});
