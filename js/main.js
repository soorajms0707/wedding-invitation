// ============================================================
//  Wedding Invitation - Main Script
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // ---------- APPLY CONFIG ----------
  applyConfig();

  // ---------- COVER OPEN ----------
  const cover = document.getElementById('cover');
  const openBtn = document.getElementById('openBtn');
  const mainContent = document.getElementById('mainContent');
  const nav = document.getElementById('nav');

  openBtn.addEventListener('click', () => {
    // Elegant cover exit animation
    cover.classList.add('opening');
    heartBurst(openBtn);

    setTimeout(() => {
      cover.classList.add('hidden');
      mainContent.style.display = 'block';

      requestAnimationFrame(() => {
        mainContent.classList.add('visible');
        nav.classList.add('visible');
      });

      // Start music
      if (CONFIG.music.enabled) {
        const audio = document.getElementById('bgMusic');
        audio.volume = CONFIG.music.volume || 0.4;
        audio.play().catch(() => {});
        document.getElementById('musicBtn').classList.add('playing');
      }

      // Start floating petals (festival mood)
      createPetals();

      // Fade-up animations
      setTimeout(observeFadeUps, 400);
    }, 550);
  });

  // Custom cursor
  initCursor();

  // ---------- MUSIC TOGGLE ----------
  const musicBtn = document.getElementById('musicBtn');
  const audio = document.getElementById('bgMusic');

  if (CONFIG.music.enabled && CONFIG.music.src) {
    audio.src = CONFIG.music.src;
  } else {
    musicBtn.style.display = 'none';
  }

  musicBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play();
      musicBtn.classList.add('playing');
      musicBtn.textContent = '🎵';
    } else {
      audio.pause();
      musicBtn.classList.remove('playing');
      musicBtn.textContent = '🔇';
    }
  });

  // ---------- MOBILE NAV ----------
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // ---------- COUNTDOWN ----------
  startCountdown(CONFIG.weddingDateTime);

  // ---------- RSVP FORM ----------
  setupRSVP();

  // ---------- GALLERY LIGHTBOX ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.getElementById('galleryGrid').addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (item) {
      lightboxImg.src = item.dataset.full || item.querySelector('img').src;
      lightbox.classList.add('active');
    }
  });

  lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });

  // ---------- SCROLL NAV VISIBILITY ----------
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      nav.classList.add('visible');
    }
  });
});

// ============================================================
//  Apply all config values to the DOM
// ============================================================
function applyConfig() {
  const c = CONFIG;

  // Cover
  document.getElementById('coverBg').style.backgroundImage = `url('${c.images.coverBackground}')`;
  document.getElementById('coverTagline').textContent = c.couple.tagline;
  document.getElementById('coverNames').textContent = c.couple.fullNames;
  document.getElementById('coverText').textContent = c.couple.invitationText;

  // Nav
  document.getElementById('navLogo').textContent =
    c.couple.groomName.charAt(0) + ' & ' + c.couple.brideName.charAt(0);

  // Hero
  document.getElementById('heroDate').textContent = c.displayDate;
  document.getElementById('groomName').textContent = c.couple.groomName;
  document.getElementById('brideName').textContent = c.couple.brideName;
  document.getElementById('inviteText').textContent = c.couple.invitationText;

  // Photos
  document.getElementById('groomImg').src = c.images.groom;
  document.getElementById('brideImg').src = c.images.bride;
  document.getElementById('groomLabel').textContent = c.couple.groomName;
  document.getElementById('brideLabel').textContent = c.couple.brideName;

  // Gallery
  const galleryGrid = document.getElementById('galleryGrid');
  galleryGrid.innerHTML = '';
  c.images.gallery.forEach(src => {
    const div = document.createElement('div');
    div.className = 'gallery-item fade-up';
    div.innerHTML = `<img src="${src}" alt="Wedding moment" loading="lazy" />`;
    galleryGrid.appendChild(div);
  });

  // Video
  document.getElementById('videoTitle').textContent = c.video.title;
  document.getElementById('videoFrame').src =
    `https://www.youtube.com/embed/${c.video.youtubeId}?rel=0&modestbranding=1`;

  // Families
  document.getElementById('familyIntro').textContent = c.families.intro;
  document.getElementById('groomFamilyTitle').textContent = c.families.groomSide.title;
  document.getElementById('groomParents').textContent = c.families.groomSide.parents;
  document.getElementById('groomAddress').textContent = c.families.groomSide.address;
  document.getElementById('brideFamilyTitle').textContent = c.families.brideSide.title;
  document.getElementById('brideParents').textContent = c.families.brideSide.parents;
  document.getElementById('brideAddress').textContent = c.families.brideSide.address;

  // Events
  const eventsList = document.getElementById('eventsList');
  eventsList.innerHTML = '';
  c.events.forEach(ev => {
    const card = document.createElement('div');
    card.className = 'event-card fade-up';
    card.innerHTML = `
      <div class="event-header">
        <div>
          <div class="event-title">${ev.title}</div>
          <div style="font-size:0.9rem;color:var(--text-light);margin-top:0.2rem;">${ev.subtitle}</div>
        </div>
        <span class="event-time">${ev.time}</span>
      </div>
      <div>
        <div class="event-venue">${ev.venue}</div>
        <div class="event-address">${ev.address}</div>
        <p class="event-desc">${ev.description}</p>
        ${ev.mapLink ? `<a class="btn-map" href="${ev.mapLink}" target="_blank" rel="noopener">📍 Open in Maps</a>` : ''}
      </div>
    `;
    eventsList.appendChild(card);
  });

  // Contact
  document.getElementById('contactMessage').textContent = c.contact.message;
  document.getElementById('groomPhoneLink').href = `tel:${c.contact.groomPhone}`;
  document.getElementById('groomPhoneText').textContent = c.contact.groomPhoneDisplay;
  document.getElementById('bridePhoneLink').href = `tel:${c.contact.bridePhone}`;
  document.getElementById('bridePhoneText').textContent = c.contact.bridePhoneDisplay;

  // Thank you
  document.getElementById('thankTitle').textContent = c.thankYou.title;
  document.getElementById('thankMessage').textContent = c.thankYou.message;
  document.getElementById('thankNames').textContent = c.couple.fullNames;
  const ls = document.getElementById('letterSign');
  if (ls) ls.textContent = 'With love, ' + c.couple.fullNames;

  // RSVP texts
  if (c.rsvp && c.rsvp.enabled) {
    document.getElementById('rsvpTitle').textContent = c.rsvp.title;
    document.getElementById('rsvpSubtitle').textContent = c.rsvp.subtitle;
    document.getElementById('rsvpIntro').textContent = c.rsvp.intro;
    document.getElementById('rsvpSuccessText').textContent = c.rsvp.successMessage;

    // Fill event checkboxes
    const checkboxes = document.getElementById('rsvpEventsCheckboxes');
    checkboxes.innerHTML = '';
    c.events.forEach((ev, i) => {
      const label = document.createElement('label');
      label.className = 'checkbox-label';
      label.innerHTML = `
        <input type="checkbox" name="events" value="${ev.title}" ${i === 0 ? 'checked' : ''} />
        <span>${ev.title}</span>
      `;
      checkboxes.appendChild(label);
    });

    // Hide events group if disabled
    if (!c.rsvp.eventsToAsk) {
      document.getElementById('eventsAttendGroup').style.display = 'none';
    }
  } else {
    const rsvpSection = document.getElementById('rsvp');
    if (rsvpSection) rsvpSection.style.display = 'none';
  }

  // Page title
  document.title = `${c.couple.fullNames} – Wedding Invitation`;
}

// ============================================================
//  Countdown Timer
// ============================================================
function startCountdown(targetDateStr) {
  const target = new Date(targetDateStr).getTime();

  function update() {
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('mins').textContent = '00';
      document.getElementById('secs').textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('secs').textContent = String(secs).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

// ============================================================
//  Scroll Fade-up Animation
// ============================================================
function observeFadeUps() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ============================================================
//  RSVP Form Handling
// ============================================================
function setupRSVP() {
  if (!CONFIG.rsvp || !CONFIG.rsvp.enabled) return;

  const form = document.getElementById('rsvpForm');
  const successBox = document.getElementById('rsvpSuccess');
  const submitBtn = document.getElementById('rsvpSubmitBtn');
  const method = CONFIG.rsvp.method || 'formsubmit';

  // Google Form mode – hide custom form, show button
  if (method === 'google') {
    form.style.display = 'none';
    const fallback = document.getElementById('googleFormFallback');
    fallback.style.display = 'block';
    document.getElementById('googleFormLink').href = CONFIG.rsvp.googleFormUrl;
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Basic validation
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    if (!name || !phone) {
      alert('Please fill in your name and phone number.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Collect form data
    const formData = new FormData(form);
    const eventsSelected = [];
    form.querySelectorAll('input[name="events"]:checked').forEach(cb => {
      eventsSelected.push(cb.value);
    });
    formData.set('events', eventsSelected.join(', ') || 'Not specified');
    formData.set('_subject', `Wedding RSVP – ${name}`);
    formData.set('_template', 'table');   // nice table email from Formsubmit
    formData.set('_captcha', 'false');    // disable reCAPTCHA for AJAX (avoids common failures)
    formData.set('_honey', '');          // honeypot anti-spam field

    try {
      let endpoint = '';

      if (method === 'formspree') {
        endpoint = CONFIG.rsvp.formspreeEndpoint;
        if (!endpoint || endpoint.includes('your-id')) {
          alert('Please set your Formspree endpoint in js/config.js → rsvp.formspreeEndpoint');
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send RSVP';
          return;
        }
      } else {
        // Formsubmit.co
        const email = CONFIG.rsvp.formsubmitEmail;
        if (!email || email.includes('your-email')) {
          alert('Please set your email in js/config.js → rsvp.formsubmitEmail');
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send RSVP';
          return;
        }
        endpoint = `https://formsubmit.co/ajax/${email}`;
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      let data = null;
      try {
        data = await response.json();
      } catch (_) {
        // non-JSON response
      }

      // FormSubmit returns success as string "true"/"false" or boolean
      const ok =
        response.ok &&
        (data == null ||
          data.success === true ||
          data.success === 'true' ||
          data.ok === true);

      if (ok) {
        form.style.display = 'none';
        successBox.style.display = 'block';
        successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      // Build a clearer error for the user
      const msg = (data && (data.message || data.error)) || '';
      console.error('RSVP failed:', response.status, data);

      if (/activ/i.test(msg)) {
        alert(
          'FormSubmit needs activation.\n\n' +
          '1. Check the inbox of: ' + (CONFIG.rsvp.formsubmitEmail || '') + '\n' +
          '2. Open the email from FormSubmit and click “Activate Form”.\n' +
          '3. Then try sending the RSVP again.\n\n' +
          '(Also check Spam / Promotions folder.)'
        );
      } else if (/web server|HTML file/i.test(msg)) {
        alert(
          'RSVP only works when the site is opened from a web server (https://…), not as a local file.\n\n' +
          'Please host the invitation online and try again.'
        );
      } else if (msg) {
        alert('Could not send RSVP: ' + msg + '\n\nPlease try again or contact us directly.');
      } else {
        alert('Something went wrong. Please try again or contact us directly.');
      }

      submitBtn.disabled = false;
      submitBtn.textContent = 'Send RSVP';
    } catch (err) {
      console.error(err);
      alert(
        'Could not reach the RSVP service. Check your internet connection, or open the site via https:// (not a local file).\n\n' +
        'If this keeps happening, activate FormSubmit in your email inbox, then try again.'
      );
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send RSVP';
    }
  });
}

// ============================================================
//  Custom Cursor
// ============================================================
function initCursor() {
  const dot = document.getElementById('cursorDot');
  const outline = document.getElementById('cursorOutline');
  if (!dot || !outline) return;

  let mouseX = 0, mouseY = 0;
  let outlineX = 0, outlineY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Smooth follow for outline
  function animateOutline() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;
    outline.style.left = outlineX + 'px';
    outline.style.top = outlineY + 'px';
    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  // Hover effect on interactive elements
  const hoverElements = 'a, button, .photo-card, .gallery-item, .btn-open, .btn-rsvp, .music-btn, input, select, textarea, .radio-label, .checkbox-label';
  document.querySelectorAll(hoverElements).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

// ============================================================
//  Floating Petals + Hearts (Romantic Festival Mood)
// ============================================================
function createPetals() {
  const container = document.getElementById('petalsContainer');
  if (!container) return;

  const petalCount = window.innerWidth < 768 ? 10 : 18;
  const heartCount = window.innerWidth < 768 ? 6 : 12;

  // Rose & gold petals
  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal' + (Math.random() > 0.55 ? ' gold' : '');
    
    const size = 10 + Math.random() * 12;
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDuration = (9 + Math.random() * 11) + 's';
    petal.style.animationDelay = (Math.random() * 9) + 's';
    petal.style.opacity = 0.45 + Math.random() * 0.4;
    
    container.appendChild(petal);
  }

  // Floating hearts for romantic mood
  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart' + (Math.random() > 0.5 ? ' gold-heart' : '');
    heart.innerHTML = '♥';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (11 + Math.random() * 10) + 'px';
    heart.style.animationDuration = (11 + Math.random() * 14) + 's';
    heart.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(heart);
  }
}


// ============================================================
//  Heart burst when the invitation is opened
// ============================================================
function heartBurst(el) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < 22; i++) {
    const h = document.createElement('span');
    h.className = 'burst-heart';
    h.textContent = Math.random() > 0.3 ? '♥' : '✦';
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 160;
    h.style.left = cx + 'px';
    h.style.top = cy + 'px';
    h.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    h.style.setProperty('--dy', Math.sin(angle) * dist - 40 + 'px');
    h.style.fontSize = (12 + Math.random() * 18) + 'px';
    h.style.color = Math.random() > 0.5 ? '#D4A5A5' : '#C9A86C';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1400);
  }
}
