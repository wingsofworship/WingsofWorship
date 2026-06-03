/* ============================
   WINGS OF WORSHIP — INTERACTIONS
   ============================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Sticky Navbar on Scroll ──
  const navbar = document.getElementById('navbar');
  const heroSection = document.getElementById('hero');

  const handleNavbarScroll = () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();


  // ── Mobile Menu Toggle ──
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const ctaMobile = document.querySelector('.navbar__cta-mobile');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');

    if (navLinks.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
      if (ctaMobile) ctaMobile.style.display = 'inline-flex';
    } else {
      document.body.style.overflow = '';
      if (ctaMobile) ctaMobile.style.display = 'none';
    }
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
      if (ctaMobile) ctaMobile.style.display = 'none';
    });
  });


  // ── Smooth Scroll for Anchor Links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  // ── Scroll Reveal Animations ──
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // ── Ministries Strip Drag Scroll ──
  const strip = document.getElementById('ministries-strip');
  let isDown = false;
  let startX;
  let scrollLeft;

  strip.addEventListener('mousedown', (e) => {
    isDown = true;
    strip.style.cursor = 'grabbing';
    startX = e.pageX - strip.offsetLeft;
    scrollLeft = strip.scrollLeft;
  });

  strip.addEventListener('mouseleave', () => {
    isDown = false;
    strip.style.cursor = 'grab';
  });

  strip.addEventListener('mouseup', () => {
    isDown = false;
    strip.style.cursor = 'grab';
  });

  strip.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - strip.offsetLeft;
    const walk = (x - startX) * 1.5;
    strip.scrollLeft = scrollLeft - walk;
  });


  // ── Active Nav Link on Scroll ──
  const sections = document.querySelectorAll('section[id]');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.querySelectorAll('a').forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--color-white)';
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });


  // ── Parallax Hero Background ──
  const heroBg = document.querySelector('.hero__bg img');

  const handleParallax = () => {
    const scrolled = window.scrollY;
    const heroHeight = heroSection.offsetHeight;

    if (scrolled < heroHeight) {
      const parallaxValue = scrolled * 0.3;
      heroBg.style.transform = `scale(1.05) translateY(${parallaxValue}px)`;
    }
  };

  window.addEventListener('scroll', handleParallax, { passive: true });



  // ── Counter Animation for Value Numbers ──
  const valueNumbers = document.querySelectorAll('.value-block__number');
  let valueAnimated = false;

  const animateValues = () => {
    if (valueAnimated) return;

    const valuesSection = document.getElementById('values');
    if (!valuesSection) return;

    const rect = valuesSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      valueAnimated = true;
      // Values are static "01", "02", "03" — just add a subtle entrance
      valueNumbers.forEach((num, i) => {
        setTimeout(() => {
          num.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          num.style.opacity = '0.1';
          num.style.transform = 'translateY(0)';
        }, i * 150);
      });
    }
  };

  window.addEventListener('scroll', animateValues, { passive: true });

});
