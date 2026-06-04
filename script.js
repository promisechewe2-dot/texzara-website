const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const nav = document.getElementById('nav');
const scrollTop = document.getElementById('scrollTop');
const revealItems = document.querySelectorAll('[data-reveal]');
const statCounters = document.querySelectorAll('.stat__num');
const faqItems = document.querySelectorAll('.faq__item');
let statsAnimated = false;

function setMobileOpen(isOpen) {
  mobileMenu.classList.toggle('open', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
}

function closeMobile() {
  setMobileOpen(false);
}

burger.addEventListener('click', () => {
  setMobileOpen(!mobileMenu.classList.contains('open'));
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobile);
});

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  nav.classList.toggle('scrolled', scrollY > 24);
  scrollTop.classList.toggle('visible', scrollY > 360);
});

scrollTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('revealed');
    revealObserver.unobserve(entry.target);

    if (entry.target.closest('.stats-bar') && !statsAnimated) {
      statsAnimated = true;
      animateStats();
    }
  });
}, { threshold: 0.2 });

revealItems.forEach((item) => revealObserver.observe(item));

function animateStats() {
  statCounters.forEach((counter) => {
    const target = Number(counter.dataset.count) || 0;
    let current = 0;
    const increment = Math.max(1, Math.floor(target / 40));
    const interval = window.setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = String(target);
        window.clearInterval(interval);
      } else {
        counter.textContent = String(current);
      }
    }, 25);
  });
}

faqItems.forEach((item) => {
  const button = item.querySelector('.faq__q');
  button.addEventListener('click', () => {
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});

const requestTypeField = document.getElementById('requestType');
const formNote = document.querySelector('.form__note');
const requestButtons = document.querySelectorAll('[data-request]');
const socialAnchors = document.querySelectorAll('.footer__social');

requestButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const requestType = button.dataset.request || 'Inquiry';

    if (requestTypeField) {
      requestTypeField.value = requestType;
    }

    if (formNote) {
      formNote.textContent = requestType === 'consultation'
        ? 'Your consultation request is ready. Fill the form and send it to book a call.'
        : 'We’ll reply within one business day and help you choose the best package.';
    }
  });
});

async function loadSiteConfig() {
  try {
    const response = await fetch('/config');
    if (!response.ok) return;

    const config = await response.json();
    if (!config || !config.social) return;

    socialAnchors.forEach((anchor) => {
      const key = anchor.dataset.social;
      const url = config.social[key];
      if (key && url) {
        anchor.href = url;
        anchor.target = '_blank';
        anchor.rel = 'noreferrer noopener';
        anchor.style.display = 'inline-flex';
      } else {
        anchor.style.display = 'none';
      }
    });
  } catch (error) {
    console.warn('Unable to load site config', error);
  }
}

loadSiteConfig();

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!formStatus) return;

    formStatus.textContent = 'Sending your message...';
    formStatus.className = 'form__status';

    const formData = new FormData(contactForm);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (response.ok && result.status === 'success') {
        formStatus.textContent = result.message || 'Thank you! Your message was sent.';
        formStatus.classList.add('success');
        contactForm.reset();
      } else {
        formStatus.textContent = result.message || 'Something went wrong. Please try again.';
        formStatus.classList.add('error');
      }
    } catch (error) {
      formStatus.textContent = 'Unable to send right now. Please try again later.';
      formStatus.classList.add('error');
    }
  });
}