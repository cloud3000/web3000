// ── Navigation ──────────────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
}

// Close mobile nav when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (navToggle) navToggle.classList.remove('open');
    if (navLinks)  navLinks.classList.remove('open');
  });
});

// ── Work History Flip Cards ──────────────────────────────────
const workGrid = document.getElementById('workGrid');

if (workGrid && typeof workHistory !== 'undefined') {
  const isTouchDevice = () => window.matchMedia('(hover: none)').matches;

  workHistory.jobs.forEach(job => {
    const items = job.p
      .map(item => {
        const text = typeof item === 'string' ? item : item.tx;
        return text.trim() ? `<li>${text}</li>` : '';
      })
      .join('');

    const badge   = job.initials || job.company.slice(0, 3).toUpperCase();
    const hintTxt = 'flip for details';

    const card = document.createElement('div');
    card.className = 'flip-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${job.company} — ${job.title}`);

    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-card-front">
          <div class="card-badge">${badge}</div>
          <div class="card-company">${job.company}</div>
          <div class="card-title">${job.title}</div>
          <div class="card-meta">
            <div class="card-meta-item">
              <i class="fas fa-calendar-alt"></i>
              <span>${job.dateRange}</span>
            </div>
            <div class="card-meta-item">
              <i class="fas fa-map-marker-alt"></i>
              <span>${job.location}</span>
            </div>
          </div>
          <div class="card-hint">
            <i class="fas fa-sync-alt"></i>
            <span class="hint-text">${hintTxt}</span>
          </div>
        </div>
        <div class="flip-card-back">
          <div class="back-header">
            <div class="back-company">${job.company}</div>
            <div class="back-dates">${job.dateRange} · ${job.location}</div>
          </div>
          <ul class="back-list">${items}</ul>
          <div class="back-footer">
            <i class="fas fa-sync-alt"></i> flip to close
          </div>
        </div>
      </div>
    `;

    // Tap to flip on touch devices
    card.addEventListener('click', () => {
      if (isTouchDevice()) {
        card.classList.toggle('flipped');
        const hint = card.querySelector('.hint-text');
        if (hint) hint.textContent = card.classList.contains('flipped') ? 'tap to close' : hintTxt;
      }
    });

    // Keyboard accessibility
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    });

    workGrid.appendChild(card);
  });
}

// ── Contact Form ─────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const status  = document.getElementById('form-status');
    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      status.textContent = 'Please fill in all fields.';
      status.className   = 'error';
      return;
    }

    const addrParts = ['michael', 'cloud3000.com'];
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href =
      `mailto:${addrParts.join('@')}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    status.textContent = 'Opening your email client\u2026';
    status.className   = 'success';
  });
}
