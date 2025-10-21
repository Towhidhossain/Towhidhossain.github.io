// Small JS for mobile menu, smooth scroll and contact form demo
document.addEventListener('DOMContentLoaded', function () {
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const menuIcon = document.getElementById('menuIcon');

  menuBtn && menuBtn.addEventListener('click', function () {
    if (mobileNav.classList.contains('hidden')) {
      mobileNav.classList.remove('hidden');
    } else {
      mobileNav.classList.add('hidden');
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile nav if open
        if (!mobileNav.classList.contains('hidden')) mobileNav.classList.add('hidden');
      }
    });
  });

  // Contact form demo
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  form && form.addEventListener('submit', function (e) {
    e.preventDefault();
    // simple client-side validation
    const data = new FormData(form);
    const name = data.get('name');
    const email = data.get('email');
    const message = data.get('message');
    if (!name || !email || !message) return;
    // show demo message
    formMessage.classList.remove('hidden');
    form.reset();
    setTimeout(() => formMessage.classList.add('hidden'), 4000);
  });

  // Set copyright year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});