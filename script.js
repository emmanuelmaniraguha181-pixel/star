/**
 * script.js – New Faith Gospel Church
 * Task 4: Form Validation
 * Task 5: JavaScript Interactivity (5 features implemented)
 * Task 6: Clean, commented, indented code
 */

/* =====================================================
   TASK 4: FORM VALIDATION
   ===================================================== */

/**
 * validateForm – validates the contact form fields.
 * Checks: empty fields, valid email format.
 * Shows success or error alert message in the DOM.
 */
function validateForm(event) {
  event.preventDefault(); // Prevent page reload

  // Get field values
  const fullName = document.getElementById('fullName');
  const email    = document.getElementById('email');
  const message  = document.getElementById('message');
  const alertBox = document.getElementById('formAlert');

  // Clear previous state
  alertBox.className = 'form-alert';
  alertBox.textContent = '';

  // --- Validation: check all required fields are filled ---
  if (!fullName || fullName.value.trim() === '') {
    showFormAlert('error', '⚠️ Please enter your Full Name.');
    fullName && fullName.focus();
    return;
  }

  if (!email || email.value.trim() === '') {
    showFormAlert('error', '⚠️ Please enter your Email Address.');
    email && email.focus();
    return;
  }

  // --- Validation: check email contains @ symbol ---
  if (!email.value.includes('@')) {
    showFormAlert('error', '⚠️ Please enter a valid email address (must include @).');
    email.focus();
    return;
  }

  if (!message || message.value.trim() === '') {
    showFormAlert('error', '⚠️ Please write a Message before submitting.');
    message && message.focus();
    return;
  }

  // --- Success ---
  showFormAlert('success', '✅ Thank you, ' + fullName.value.trim() + '! Your message has been received. We will be in touch soon. God bless you! 🙏');
  
  // Reset form after successful submission
  document.getElementById('contactForm').reset();
}

/**
 * showFormAlert – displays an alert message inside the form.
 * @param {string} type    - 'success' or 'error'
 * @param {string} message - the text to display
 */
function showFormAlert(type, message) {
  const alertBox = document.getElementById('formAlert');
  if (!alertBox) return;
  alertBox.textContent = message;
  alertBox.className = 'form-alert ' + type;
  // Scroll to alert
  alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
}


/* =====================================================
   TASK 5: INTERACTIVE FEATURES
   ===================================================== */

/**
 * Feature 1: Daily Blessing – changes text when button is clicked
 */
const blessings = [
  '"The LORD bless you and keep you." — Numbers 6:24',
  '"I know the plans I have for you, plans to prosper you." — Jeremiah 29:11',
  '"My grace is sufficient for you, for my power is made perfect in weakness." — 2 Cor 12:9',
  '"Trust in the LORD with all your heart and lean not on your own understanding." — Proverbs 3:5',
  '"He gives strength to the weary and increases the power of the weak." — Isaiah 40:29',
  '"Do not be anxious about anything, but in every situation present your requests to God." — Philippians 4:6',
];

let blessingIndex = 0;

function showBlessing() {
  const el = document.getElementById('blessingText');
  if (!el) return;
  // Cycle through blessings
  el.style.opacity = '0';
  setTimeout(() => {
    el.textContent = blessings[blessingIndex % blessings.length];
    el.style.opacity = '1';
    el.style.transition = 'opacity 0.4s ease';
    blessingIndex++;
  }, 200);
}


/**
 * Feature 2: Display current date and time
 */
function showDateTime() {
  const el = document.getElementById('datetime');
  if (!el) return;
  const now = new Date();
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  };
  el.textContent = now.toLocaleDateString('en-GB', options);
  // Auto-refresh every second
  clearInterval(window._dtInterval);
  window._dtInterval = setInterval(() => {
    const n = new Date();
    el.textContent = n.toLocaleDateString('en-GB', options);
  }, 1000);
}


/**
 * Feature 3: Toggle light / dark mode (change background color via JS)
 */
let darkModeOn = false;

function toggleTheme() {
  const btn = document.getElementById('themeToggle');
  darkModeOn = !darkModeOn;
  document.body.classList.toggle('dark-mode', darkModeOn);

  if (btn) {
    btn.textContent = darkModeOn ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode';
  }
}


/**
 * Feature 4: Show/hide prayer section (toggle visibility)
 */
const prayers = [
  'Lord, I thank You for waking me up today. Guide my steps and order my paths. Let Your will be done in my life. In Jesus name, Amen.',
  'Heavenly Father, I cast all my anxieties on You. Fill me with Your peace that surpasses all understanding. Amen.',
  'Lord, I pray for my family today. Protect them, provide for them, and draw them closer to You. Amen.',
  'Jesus, be the Lord of every area of my life — my work, my relationships, my health, and my future. Amen.',
];

let prayerVisible = false;
let prayerIndex   = 0;

function togglePrayer() {
  const el = document.getElementById('prayerText');
  if (!el) return;

  prayerVisible = !prayerVisible;
  if (prayerVisible) {
    el.style.fontStyle = 'italic';
    el.style.color = '#B8860B';
    el.textContent = prayers[prayerIndex % prayers.length];
    prayerIndex++;
  } else {
    el.textContent = 'Click to reveal a short prayer.';
    el.style.color = '';
    el.style.fontStyle = '';
  }
}


/**
 * Feature 5: Hymn search filter (Task 2 list + Task 5 interactivity)
 */
function searchHymns() {
  const query = document.getElementById('hymnSearch').value.toLowerCase().trim();
  const cards  = document.querySelectorAll('.hymn-card');

  cards.forEach(card => {
    const title = card.getAttribute('data-title') || card.querySelector('h3').textContent.toLowerCase();
    if (title.includes(query)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}


/**
 * Toggle hymn lyrics expand/collapse
 */
function toggleLyrics(btn) {
  const card    = btn.closest('.hymn-card');
  const lyrics  = card.querySelector('.hymn-lyrics');
  const showing = btn.textContent.includes('Hide');

  lyrics.style.display = showing ? '' : 'block';
  btn.textContent = showing ? 'Show Full Lyrics' : 'Hide Lyrics';
}


/* =====================================================
   INIT – runs when DOM is ready
   ===================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Collapse all lyrics by default (show only first paragraph)
  document.querySelectorAll('.hymn-card .hymn-lyrics').forEach(el => {
    const paras = el.querySelectorAll('p');
    paras.forEach((p, i) => {
      if (i > 0) p.style.display = 'none'; // hide extra paragraphs until expanded
    });
  });

  // Highlight active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav ul li a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  console.log('✝ New Faith Gospel Church — script.js loaded successfully.');
});
