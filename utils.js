/**
 * CROP CARE – Shared Utilities
 * Navigation, Toast, Auth guards, Particles, etc.
 */

/* ── Session Management ── */
const Session = {
  get: () => JSON.parse(localStorage.getItem('cc_session') || 'null'),
  set: (data) => localStorage.setItem('cc_session', JSON.stringify(data)),
  clear: () => localStorage.removeItem('cc_session'),
  isLoggedIn: () => !!localStorage.getItem('cc_session'),
  getUser: () => Session.get()?.user || null,
};

/* ── Toast Notifications ── */
const Toast = {
  container: null,
  init() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  },
  show(message, type = 'info', duration = 3500) {
    this.init();
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
    this.container.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'slideIn 0.3s ease reverse';
      setTimeout(() => toast.remove(), 280);
    }, duration);
  },
  success: (msg) => Toast.show(msg, 'success'),
  error: (msg) => Toast.show(msg, 'error'),
  info: (msg) => Toast.show(msg, 'info'),
  warning: (msg) => Toast.show(msg, 'warning'),
};

/* ── Particles ── */
function initParticles(count = 12) {
  const container = document.getElementById('particles');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 2;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 20 + 15}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.2 + 0.05};
    `;
    container.appendChild(p);
  }
}

/* ── Navbar Builder ── */
function buildNavbar(activePage = '') {
  const user = Session.getUser();
  const nav = document.getElementById('mainNavbar');
  if (!nav) return;

  const links = [
    { key: 'dashboard', href: 'dashboard.html', icon: '📊', label: 'nav_dashboard' },
    { key: 'crop', href: 'crop-recommendation.html', icon: '🌾', label: 'nav_crops' },
    { key: 'fertilizer', href: 'fertilizer.html', icon: '🧪', label: 'nav_fertilizer' },
    { key: 'disease', href: 'disease-detection.html', icon: '🔬', label: 'nav_disease' },
    { key: 'schemes', href: 'schemes.html', icon: '📋', label: 'nav_schemes' },
    { key: 'market', href: 'market-price.html', icon: '📈', label: 'nav_market' },
    { key: 'calendar', href: 'farming-calendar.html', icon: '📅', label: 'nav_calendar' },
    { key: 'weather', href: 'weather.html', icon: '🌤️', label: 'nav_weather' },
    { key: 'experts', href: 'expert-contacts.html', icon: '👨‍🌾', label: 'nav_experts' },
  ];

  nav.innerHTML = `
    <a href="dashboard.html" class="nav-brand">
      <span class="logo-icon">🌾</span>
      <span>Crop Care</span>
    </a>
    <nav class="nav-links" id="navLinks">
      ${links.slice(0,6).map(l => `
        <a href="${l.href}" class="${activePage===l.key?'active':''}" data-i18n="${l.label}">${i18n.t(l.label)}</a>
      `).join('')}
    </nav>
    <div class="nav-right">
      <select class="lang-select" id="langSelect" title="Select Language"></select>
      ${user ? `
        <span style="font-size:0.8rem;color:var(--clr-text2);font-weight:600;">👤 ${user.name || 'Farmer'}</span>
        <button class="btn btn-sm btn-secondary" onclick="logoutUser()" data-i18n="nav_logout">${i18n.t('nav_logout')}</button>
      ` : `
        <a href="index.html" class="btn btn-sm btn-outline" data-i18n="nav_login">${i18n.t('nav_login')}</a>
        <a href="register.html" class="btn btn-sm btn-primary" data-i18n="nav_register">${i18n.t('nav_register')}</a>
      `}
      <button class="hamburger" id="hamburgerBtn" aria-label="Menu">☰</button>
    </div>
  `;

  // Mobile nav
  let mobileNav = document.getElementById('mobileNav');
  if (!mobileNav) {
    mobileNav = document.createElement('div');
    mobileNav.id = 'mobileNav';
    mobileNav.className = 'mobile-nav';
    mobileNav.innerHTML = `
      <button class="mobile-close" id="mobileClose">✕</button>
      ${links.map(l => `<a href="${l.href}" data-i18n="${l.label}">${l.icon} ${i18n.t(l.label)}</a>`).join('')}
      ${user ? `<button class="btn btn-danger" onclick="logoutUser()">🚪 ${i18n.t('nav_logout')}</button>` : ''}
    `;
    document.body.appendChild(mobileNav);
  }

  document.getElementById('hamburgerBtn')?.addEventListener('click', () => mobileNav.classList.add('open'));
  document.getElementById('mobileClose')?.addEventListener('click', () => mobileNav.classList.remove('open'));

  // Language selector
  const langSel = document.getElementById('langSelect');
  if (langSel) {
    i18n.buildSelect(langSel, i18n.currentLang);
    langSel.addEventListener('change', (e) => {
      i18n.setLanguage(e.target.value);
      // Rebuild navbar labels
      document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = i18n.t(el.getAttribute('data-i18n'));
      });
    });
  }
}

/* ── Sidebar Builder ── */
function buildSidebar(activePage = '') {
  const sidebar = document.getElementById('mainSidebar');
  if (!sidebar) return;

  const items = [
    { key: 'dashboard', href: 'dashboard.html', icon: '📊', label: 'nav_dashboard' },
    { key: 'crop', href: 'crop-recommendation.html', icon: '🌾', label: 'nav_crops' },
    { key: 'fertilizer', href: 'fertilizer.html', icon: '🧪', label: 'nav_fertilizer' },
    { key: 'disease', href: 'disease-detection.html', icon: '🔬', label: 'nav_disease' },
    { key: 'schemes', href: 'schemes.html', icon: '📋', label: 'nav_schemes' },
    { key: 'market', href: 'market-price.html', icon: '📈', label: 'nav_market' },
    { key: 'calendar', href: 'farming-calendar.html', icon: '📅', label: 'nav_calendar' },
    { key: 'weather', href: 'weather.html', icon: '🌤️', label: 'nav_weather' },
    { key: 'experts', href: 'expert-contacts.html', icon: '👨‍🌾', label: 'nav_experts' },
  ];

  sidebar.innerHTML = items.map(item => `
    <a href="${item.href}" class="sidebar-item ${activePage===item.key?'active':''}">
      <span class="icon">${item.icon}</span>
      <span class="sidebar-label" data-i18n="${item.label}">${i18n.t(item.label)}</span>
    </a>
  `).join('');
}

/* ── Auth Guard ── */
function requireAuth(redirect = 'index.html') {
  if (!Session.isLoggedIn()) {
    window.location.href = redirect;
    return false;
  }
  return true;
}

/* ── Logout ── */
function logoutUser() {
  Session.clear();
  Toast.info('Logged out successfully');
  setTimeout(() => window.location.href = 'index.html', 800);
}

/* ── Form Validator ── */
const Validator = {
  mobile: (v) => /^[6-9]\d{9}$/.test(v.replace(/\s/g, '')),
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  otp: (v) => /^\d{4,6}$/.test(v),
  required: (v) => v && v.trim().length > 0,
};

/* ── Loading Overlay ── */
function showLoading(text = 'Loading...') {
  let overlay = document.getElementById('loadingOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'loadingOverlay';
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `<div class="spinner"></div><p class="loading-text" id="loadingText">${text}</p>`;
    document.body.appendChild(overlay);
  } else {
    document.getElementById('loadingText').textContent = text;
    overlay.style.display = 'flex';
  }
}

function hideLoading() {
  const overlay = document.getElementById('loadingOverlay');
  if (overlay) overlay.style.display = 'none';
}

/* ── Mini Chart (Bar) ── */
function drawBarChart(canvasId, labels, values, color = '#22c55e') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const pad = 30, barW = (W - pad * 2) / values.length;
  const max = Math.max(...values) * 1.1;

  ctx.clearRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  [0.25, 0.5, 0.75, 1].forEach(f => {
    const y = H - pad - (H - pad * 2) * f;
    ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
  });

  // Bars + gradient
  values.forEach((v, i) => {
    const x = pad + i * barW + barW * 0.1;
    const bw = barW * 0.8;
    const bh = ((H - pad * 2) * v) / max;
    const y = H - pad - bh;

    const grad = ctx.createLinearGradient(0, y, 0, H - pad);
    grad.addColorStop(0, color);
    grad.addColorStop(1, color + '40');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, bw, bh, 4) : ctx.rect(x, y, bw, bh);
    ctx.fill();

    // Label
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.font = '10px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + bw / 2, H - 8);

    // Value
    ctx.fillStyle = color;
    ctx.font = 'bold 9px Inter';
    ctx.fillText(v, x + bw / 2, y - 4);
  });
}

/* ── Line Chart ── */
function drawLineChart(canvasId, labels, values, color = '#22c55e') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const pad = 35;
  const min = Math.min(...values) * 0.98;
  const max = Math.max(...values) * 1.02;
  const range = max - min || 1;

  ctx.clearRect(0, 0, W, H);

  const toX = (i) => pad + (i / (values.length - 1)) * (W - pad * 2);
  const toY = (v) => H - pad - ((v - min) / range) * (H - pad * 2);

  // Grid
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  [0, 0.25, 0.5, 0.75, 1].forEach(f => {
    const y = H - pad - (H - pad * 2) * f;
    ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
  });

  // Area fill
  ctx.beginPath();
  ctx.moveTo(toX(0), toY(values[0]));
  values.forEach((v, i) => ctx.lineTo(toX(i), toY(v)));
  ctx.lineTo(toX(values.length - 1), H - pad);
  ctx.lineTo(toX(0), H - pad);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, color + '40');
  grad.addColorStop(1, color + '00');
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.moveTo(toX(0), toY(values[0]));
  values.forEach((v, i) => ctx.lineTo(toX(i), toY(v)));
  ctx.stroke();

  // Dots
  values.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(toX(i), toY(v), 4, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#0a0f0d';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Labels
  labels.forEach((l, i) => {
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.font = '10px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(l, toX(i), H - 8);
  });
}

/* ── State Dropdown Builder ── */
function buildStateDropdown(selectEl, placeholder = '-- Select State --') {
  selectEl.innerHTML = `<option value="">${placeholder}</option>`;
  INDIAN_STATES.forEach(state => {
    const opt = document.createElement('option');
    opt.value = state;
    opt.textContent = state;
    selectEl.appendChild(opt);
  });
}

/* ── District Dropdown Builder ── */
function buildDistrictDropdown(selectEl, state, placeholder = '-- Select District --') {
  selectEl.innerHTML = `<option value="">${placeholder}</option>`;
  const dists = DISTRICTS[state] || [];
  if (dists.length === 0) {
    const opt = document.createElement('option');
    opt.textContent = 'Enter manually';
    selectEl.appendChild(opt);
    return;
  }
  dists.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = d;
    selectEl.appendChild(opt);
  });
}

/* ── Number Formatter ── */
function fmtNum(n) {
  return new Intl.NumberFormat('en-IN').format(n);
}

/* ── Simulate API delay ── */
function simulateDelay(ms = 1000) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ── Tabs ── */
function initTabs(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = container.querySelector(`[data-panel="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });
}

/* ── OTP Generator (mock) ── */
function generateOTP() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

/* ── Google Auth (mock) ── */
function mockGoogleAuth() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        name: 'Farmer User',
        email: 'farmer@gmail.com',
        avatar: 'https://ui-avatars.com/api/?name=Farmer&background=22c55e&color=fff',
      });
    }, 1000);
  });
}
