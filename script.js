/**
 * VISHAL SAHAR PORTFOLIO — script.js
 * E-Book navigation, typing effect, contact form validation
 */

/* ============================================================
   GLOBAL STATE
   ============================================================ */
let currentPage = 0;
const totalPages = 8;
const pages = document.querySelectorAll('.page');
const navBtns = document.querySelectorAll('.nav-btn');
const dots = document.querySelectorAll('.dot');

/* ============================================================
   LOADER
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    // Trigger hero animations after load
    startTyping();
  }, 1600);
});

/* ============================================================
   PAGE NAVIGATION (E-BOOK STYLE)
   ============================================================ */
function goToPage(targetIndex) {
  if (targetIndex === currentPage) return;
  if (targetIndex < 0 || targetIndex >= totalPages) return;

  const direction = targetIndex > currentPage ? 1 : -1;

  // Remove active from current page
  pages[currentPage].classList.remove('active');
  pages[currentPage].classList.add(direction === 1 ? 'exit-left' : 'exit-right');

  // Clean up exit class after transition
  const exitPage = pages[currentPage];
  setTimeout(() => {
    exitPage.classList.remove('exit-left', 'exit-right');
  }, 600);

  // Activate new page
  currentPage = targetIndex;
  pages[currentPage].classList.add('active');

  // Update nav & dots
  navBtns.forEach((btn, i) => btn.classList.toggle('active', i === currentPage));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentPage));
}

/* ============================================================
   KEYBOARD NAVIGATION
   ============================================================ */
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goToPage(currentPage + 1);
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   goToPage(currentPage - 1);
});

/* ============================================================
   SWIPE / TOUCH NAVIGATION
   ============================================================ */
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  // Horizontal swipe (ignore vertical scrolling)
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    if (dx < 0) goToPage(currentPage + 1); // swipe left → next
    else        goToPage(currentPage - 1); // swipe right → prev
  }
}, { passive: true });

/* ============================================================
   TYPING EFFECT (HERO)
   ============================================================ */
const roles = [
  'SEO Analyst',
  'Digital Marketer',
  'Data Enthusiast',
  'Growth Hacker',
];
let roleIdx = 0;
let charIdx = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed-role');

function startTyping() {
  if (!typedEl) return;
  typeLoop();
}

function typeLoop() {
  const role = roles[roleIdx];
  if (isDeleting) {
    typedEl.textContent = role.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typedEl.textContent = role.substring(0, charIdx + 1);
    charIdx++;
  }

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIdx === role.length) {
    speed = 1800; // pause before deleting
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    speed = 400;
  }
  setTimeout(typeLoop, speed);
}

/* ============================================================
   CONTACT FORM VALIDATION
   ============================================================ */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name    = document.getElementById('name');
    const email   = document.getElementById('email');
    const message = document.getElementById('message');

    const errName    = document.getElementById('err-name');
    const errEmail   = document.getElementById('err-email');
    const errMessage = document.getElementById('err-message');

    // Reset
    [errName, errEmail, errMessage].forEach(el => el.textContent = '');

    // Validate name
    if (!name.value.trim()) {
      errName.textContent = 'Name is required.';
      valid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      errEmail.textContent = 'Email is required.';
      valid = false;
    } else if (!emailRegex.test(email.value.trim())) {
      errEmail.textContent = 'Please enter a valid email address.';
      valid = false;
    }

    // Validate message
    if (!message.value.trim()) {
      errMessage.textContent = 'Message is required.';
      valid = false;
    }

    if (valid) {
      // EDIT HERE: Replace with your EmailJS / Formspree endpoint
      // emailjs.send('service_id', 'template_id', { name: name.value, email: email.value, message: message.value });
      // For now, show success
      form.reset();
      const successEl = document.getElementById('form-success');
      successEl.style.display = 'flex';
      setTimeout(() => { successEl.style.display = 'none'; }, 5000);
    }
  });
}

/* ============================================================
   SCROLL SPY — keep nav active on mobile scroll
   ============================================================ */
function isMobile() { return window.innerWidth <= 640; }

if (isMobile()) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = Array.from(pages).indexOf(entry.target);
        if (idx >= 0) {
          navBtns.forEach((btn, i) => btn.classList.toggle('active', i === idx));
          dots.forEach((dot, i) => dot.classList.toggle('active', i === idx));
        }
      }
    });
  }, { threshold: 0.5 });

  pages.forEach(page => observer.observe(page));
}
