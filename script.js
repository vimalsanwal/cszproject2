// Basic interactive behaviors: mobile toggle, smooth scroll, registration -> localStorage,
// testimonials slider, prefill registration from course buttons.

document.addEventListener('DOMContentLoaded', () => {
  // year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile nav if open
        closeMobileNav();
      }
    });
  });

  // mobile menu toggle
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');
  mobileToggle.addEventListener('click', () => {
    const shown = mobileNav.getAttribute('aria-hidden') === 'false';
    mobileNav.setAttribute('aria-hidden', shown ? 'true' : 'false');
  });

  // cta buttons open contact
  document.getElementById('ctaJoin').addEventListener('click', () => {
    document.querySelector('#contact').scrollIntoView({behavior:'smooth'});
  });
  document.getElementById('joinBtn').addEventListener('click', () => {
    document.querySelector('#contact').scrollIntoView({behavior:'smooth'});
  });

  // testimonials slider
  let testiIndex = 0;
  const testis = document.querySelectorAll('.testi');
  document.getElementById('nextTesti').addEventListener('click', ()=> { showTesti(testiIndex+1) });
  document.getElementById('prevTesti').addEventListener('click', ()=> { showTesti(testiIndex-1) });
  function showTesti(i){
    testis[testiIndex].style.display='none';
    testiIndex = (i + testis.length) % testis.length;
    testis[testiIndex].style.display='block';
  }

  // Register form handling
  const form = document.getElementById('registerForm');
  const formNote = document.getElementById('formNote');

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    // collect
    const entry = {
      id: 'reg_' + Date.now(),
      name: document.getElementById('name').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      course: document.getElementById('courseSelect').value,
      message: document.getElementById('message').value.trim(),
      createdAt: new Date().toISOString()
    };

    if (!/^\d{10}$/.test(entry.phone)) {
      formNote.style.color = 'crimson';
      formNote.textContent = 'Please enter a valid 10 digit phone number.';
      return;
    }

    // save to localStorage as dummy DB
    const key = 'chatur_registrations';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.push(entry);
    localStorage.setItem(key, JSON.stringify(existing, null, 2));

    formNote.style.color = 'green';
    formNote.textContent = 'Registration received! We will contact you soon.';

    // reset (keep course selected)
    document.getElementById('name').value='';
    document.getElementById('phone').value='';
    document.getElementById('email').value='';
    document.getElementById('message').value='';
    setTimeout(()=> formNote.textContent = '', 6000);
  });

  // Export registrations JSON
  document.getElementById('exportJSON').addEventListener('click', () => {
    const key = 'chatur_registrations';
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    if (data.length === 0) {
      alert('No registrations found in local storage.');
      return;
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chatur_registrations.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // Prefill from course buttons
  window.prefillEnroll = function(course){
    document.getElementById('courseSelect').value = course || '';
    document.querySelector('#contact').scrollIntoView({behavior:'smooth'});
    // focus name
    document.getElementById('name').focus();
  };

  // open register for test series specific packages
  window.openRegister = function(pkg){
    document.getElementById('courseSelect').value = pkg;
    document.querySelector('#contact').scrollIntoView({behavior:'smooth'});
  };

  // Utility to close mobile nav after clicking
  function closeMobileNav(){
    const mobileNavEl = document.getElementById('mobileNav');
    if(mobileNavEl) mobileNavEl.setAttribute('aria-hidden','true');
  }

  // initial hide mobile nav for accessibility
  document.getElementById('mobileNav').setAttribute('aria-hidden','true');
});
