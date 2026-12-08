/* Adventures Tools — Shared Navigation, Profile, Google Sign-In, Dark Mode, Retention & Contact Logic */
window.AT_TOOLS = [{"id": "jpg-to-pdf", "url": "/jpg-to-pdf", "name": "JPG to PDF", "short": "Convert photos to a clean PDF in seconds", "category": "PDF & Docs", "icon": "🖼️"}, {"id": "pdf-to-jpg", "url": "/pdf-to-jpg", "name": "PDF to JPG", "short": "Extract every PDF page as crisp JPG images", "category": "PDF & Docs", "icon": "📄"}, {"id": "merge-pdf", "url": "/merge-pdf", "name": "Merge PDF", "short": "Combine multiple PDFs into one file", "category": "PDF & Docs", "icon": "📑"}, {"id": "split-pdf", "url": "/split-pdf", "name": "Split PDF", "short": "Extract specific pages or split every page", "category": "PDF & Docs", "icon": "✂️"}, {"id": "rotate-pdf", "url": "/rotate-pdf", "name": "Rotate PDF", "short": "Fix upside-down or sideways PDF pages", "category": "PDF & Docs", "icon": "🔄"}, {"id": "text-to-pdf", "url": "/text-to-pdf", "name": "Text / Doc to PDF", "short": "Turn plain text or .txt files into clean PDFs", "category": "PDF & Docs", "icon": "📝"}, {"id": "compress", "url": "/compress", "name": "Compress Image", "short": "Shrink images to exact KB (20KB, 50KB, 100KB)", "category": "Image & QR", "icon": "🗜️"}, {"id": "image-resizer", "url": "/image-resizer", "name": "Image Resizer", "short": "Resize photos by exact pixels, %, or presets", "category": "Image & QR", "icon": "📐"}, {"id": "image-converter", "url": "/image-converter", "name": "Image Format Converter", "short": "Bulk convert JPG, PNG, and WEBP instantly", "category": "Image & QR", "icon": "🔁"}, {"id": "bg-remover", "url": "/bg-remover", "name": "BG Remover", "short": "Remove solid backgrounds & export transparent PNG", "category": "Image & QR", "icon": "🪄"}, {"id": "qr-generator", "url": "/qr-generator", "name": "QR Code Generator", "short": "Create custom QR codes for URL, Wi-Fi, WhatsApp", "category": "Image & QR", "icon": "📱"}, {"id": "loan-emi", "url": "/loan-emi", "name": "Loan EMI Calculator", "short": "Calculate monthly EMI, total interest & schedule", "category": "Calculators & Time", "icon": "🏦"}, {"id": "age-calculator", "url": "/age-calculator", "name": "Age Calculator", "short": "Exact age, birth day facts, Driver No & Lucky Color", "category": "Calculators & Time", "icon": "⏳"}, {"id": "unit-converter", "url": "/unit-converter", "name": "Unit Converter", "short": "Convert Length, Weight, Temp, Area, Volume & Data", "category": "Calculators & Time", "icon": "⚖️"}, {"id": "timer", "url": "/timer", "name": "Timer", "short": "Countdown timer with alerts & Rotate Fullscreen", "category": "Calculators & Time", "icon": "⏱️"}, {"id": "stopwatch", "url": "/stopwatch", "name": "Stopwatch", "short": "Precision lap stopwatch with CSV export & Fullscreen", "category": "Calculators & Time", "icon": "⏲️"}];

/*
 * OPTIONAL: To enable live 1-click Google OAuth ("Sign in with Google"),
 * paste your free Google Cloud OAuth Web Client ID below:
 * Example: '1234567890-abcdefg.apps.googleusercontent.com'
 */
window.AT_GOOGLE_CLIENT_ID = '';

(function () {
  const CURRENT_ID = document.body.dataset.toolId || 'jpg-to-pdf';

  // Inject extra CSS for Google Sign-In button, Dark Mode, and enhanced Menu Drawer
  function injectExtraStyles() {
    if (document.getElementById('atExtraStyles')) return;
    const style = document.createElement('style');
    style.id = 'atExtraStyles';
    style.textContent = `
      
      /* Fix gradient buttons inside legal/help pages so text is crisp white with no underline */
      .legal-content a.btn-grad,
      a.btn-grad {
        color: #ffffff !important;
        text-decoration: none !important;
        font-weight: 700 !important;
      }

      /* Google Sign-In Button */
      .btn-google {
        width: 100%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        padding: 11px 16px;
        border-radius: 12px;
        border: 1.5px solid var(--border);
        background: #ffffff;
        color: #1e293b;
        font-size: 0.92rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.16s, border-color 0.16s, box-shadow 0.16s;
      }
      .btn-google:hover {
        background: #f8fafc;
        border-color: #cbd5e1;
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
      }
      .auth-divider {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 14px 0;
        color: var(--muted);
        font-size: 0.78rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
      .auth-divider::before, .auth-divider::after {
        content: '';
        flex: 1;
        height: 1px;
        background: var(--border);
      }
      .auth-tabs {
        display: flex;
        gap: 6px;
        margin-bottom: 14px;
        background: var(--surface-2);
        padding: 4px;
        border-radius: 12px;
      }
      .auth-tab-btn {
        flex: 1;
        padding: 8px 10px;
        border: none;
        border-radius: 9px;
        background: transparent;
        color: var(--muted);
        font-weight: 700;
        font-size: 0.86rem;
        cursor: pointer;
        transition: all 0.15s;
      }
      .auth-tab-btn.active {
        background: #ffffff;
        color: var(--purple);
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
      }
      .profile-email-badge {
        font-size: 0.74rem;
        color: var(--muted);
        word-break: break-all;
        margin-top: -4px;
      }
      .drawer-section-label {
        font-size: 0.7rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.6px;
        color: var(--muted);
        padding: 10px 14px 4px;
      }
      .drawer-stat-pill {
        margin: 0 16px 8px;
        padding: 9px 12px;
        border-radius: 12px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        font-size: 0.78rem;
        color: var(--muted);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .drawer-auth-box {
        margin-top: auto;
        padding: 14px 16px;
        border-top: 1px solid var(--border);
        display: flex;
        gap: 8px;
        background: var(--surface);
        position: sticky;
        bottom: 0;
      }

      /* Dark Mode Support (Preserves Pink-Violet-Purple-Blue Brand) */
      html.at-dark {
        --bg: #0b1120;
        --surface: #111827;
        --surface-2: #1e293b;
        --text: #f1f5f9;
        --muted: #94a3b8;
        --border: #263248;
        --shadow-sm: 0 4px 16px rgba(0, 0, 0, 0.35);
        --shadow-md: 0 12px 30px rgba(0, 0, 0, 0.45);
      }
      html.at-dark .site-header {
        background: rgba(17, 24, 39, 0.94);
      }
      html.at-dark .brand-adventures {
        color: #ffffff;
      }
      html.at-dark .workspace-dashed {
        background: linear-gradient(180deg, #111827 0%, #0f172a 100%);
      }
      html.at-dark .trust-badge,
      html.at-dark .field-input,
      html.at-dark .field-select,
      html.at-dark .field-textarea,
      html.at-dark .tool-tile,
      html.at-dark .app-mini-link,
      html.at-dark .file-card,
      html.at-dark .return-chip,
      html.at-dark .pill-chip,
      html.at-dark .btn-outline,
      html.at-dark .modal-box,
      html.at-dark .profile-mini-btn,
      html.at-dark .profile-name-input,
      html.at-dark .tools-search {
        background: #1e293b;
        color: #f1f5f9;
        border-color: #334155;
      }
      html.at-dark .field-label,
      html.at-dark .data-table th {
        color: #cbd5e1;
      }
      html.at-dark .auth-tab-btn.active {
        background: #111827;
        color: #c4b5fd;
      }
      html.at-dark .btn-google {
        background: #1e293b;
        color: #f8fafc;
        border-color: #334155;
      }
      html.at-dark .btn-google:hover {
        background: #273449;
      }
      html.at-dark .btn-soft:hover,
      html.at-dark .mini-act:hover {
        background: #334155;
      }
    `;
    document.head.appendChild(style);
  }

  // Apply custom /favicon.png across ALL pages automatically
  function applySiteFavicon() {
    document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]').forEach(el => el.remove());
    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.type = 'image/png';
    icon.sizes = '192x192';
    icon.href = '/favicon.png';
    document.head.appendChild(icon);

    const apple = document.createElement('link');
    apple.rel = 'apple-touch-icon';
    apple.href = '/favicon.png';
    document.head.appendChild(apple);
  }
  applySiteFavicon();

  // Apply saved theme immediately
  if (localStorage.getItem('at_theme') === 'dark') {
    document.documentElement.classList.add('at-dark');
  }

  window.toggleThemeMode = function () {
    const isDark = document.documentElement.classList.toggle('at-dark');
    localStorage.setItem('at_theme', isDark ? 'dark' : 'light');
    updateThemeMenuLabel();
    showToast(isDark ? 'Dark Mode enabled' : 'Light Mode enabled');
  };

  function updateThemeMenuLabel() {
    const btn = document.getElementById('drawerThemeBtn');
    if (!btn) return;
    const isDark = document.documentElement.classList.contains('at-dark');
    btn.innerHTML = isDark ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode';
  }

  // Share Website
  window.shareAdventuresTools = async function () {
    const shareData = {
      title: 'Adventures Tools — 16 Free Online PDF, Image & Utility Tools',
      text: 'Check out Adventures Tools: 16 fast, 100% free & private browser tools (PDF, Compress Image, Age Calculator, Timer & more).',
      url: 'https://adventurestools.pages.dev/'
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (e) {}
    }
    try {
      await navigator.clipboard.writeText(shareData.url);
      showToast('Website link copied to clipboard!');
    } catch (e) {
      showToast('Share: https://adventurestools.pages.dev');
    }
  };

  // Toast Notification
  window.showToast = function (msg) {
    let el = document.getElementById('atToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'atToast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window._atToastT);
    window._atToastT = setTimeout(() => el.classList.remove('show'), 2800);
  };

  // Local Privacy Counter
  window.incrementProcessedCount = function (count = 1) {
    const cur = parseInt(localStorage.getItem('at_processed_count') || '0', 10) + count;
    localStorage.setItem('at_processed_count', String(cur));
    const el = document.getElementById('privacyCountVal');
    if (el) el.textContent = cur;
    const dEl = document.getElementById('drawerCountVal');
    if (dEl) dEl.textContent = cur;
  };

  // Record Recently Used
  function recordRecent(id) {
    if (!window.AT_TOOLS.some(t => t.id === id)) return;
    let rec = [];
    try { rec = JSON.parse(localStorage.getItem('at_recent') || '[]'); } catch (e) {}
    rec = [id, ...rec.filter(x => x !== id)].slice(0, 5);
    localStorage.setItem('at_recent', JSON.stringify(rec));
  }

  function getPinned() {
    try {
      const p = JSON.parse(localStorage.getItem('at_pinned') || 'null');
      if (Array.isArray(p)) return p;
    } catch (e) {}
    return ['jpg-to-pdf', 'compress', 'age-calculator', 'timer'];
  }

  function renderReturnBar() {
    const pinnedRow = document.getElementById('pinnedRow');
    const recentRow = document.getElementById('recentRow');
    const pinBtn = document.getElementById('pinCurrentBtn');
    const countEl = document.getElementById('privacyCountVal');
    if (countEl) countEl.textContent = localStorage.getItem('at_processed_count') || '0';

    const pinned = getPinned();
    if (pinBtn) {
      const isPinned = pinned.includes(CURRENT_ID);
      pinBtn.textContent = isPinned ? '★ Pinned' : '☆ Pin This Tool';
      pinBtn.onclick = () => {
        let next = getPinned();
        if (next.includes(CURRENT_ID)) {
          next = next.filter(x => x !== CURRENT_ID);
          showToast('Removed from Pinned tools');
        } else {
          next = [CURRENT_ID, ...next].slice(0, 6);
          showToast('Pinned for quick access!');
        }
        localStorage.setItem('at_pinned', JSON.stringify(next));
        renderReturnBar();
      };
    }

    if (pinnedRow) {
      pinnedRow.innerHTML = '<span class="return-label">Pinned:</span>' + pinned.map(id => {
        const t = window.AT_TOOLS.find(x => x.id === id);
        if (!t) return '';
        return `<a class="return-chip ${t.id === CURRENT_ID ? 'active' : ''}" href="${t.url}">${t.icon} ${t.name}</a>`;
      }).join('');
    }

    if (recentRow) {
      let rec = [];
      try { rec = JSON.parse(localStorage.getItem('at_recent') || '[]'); } catch (e) {}
      recentRow.innerHTML = '<span class="return-label">Recent:</span>' + rec.map(id => {
        const t = window.AT_TOOLS.find(x => x.id === id);
        if (!t) return '';
        return `<a class="return-chip ${t.id === CURRENT_ID ? 'active' : ''}" href="${t.url}">${t.icon} ${t.name}</a>`;
      }).join('');
    }
  }

  // Render 9-Dot Apps Menu
  function renderAppsMenu() {
    const body = document.getElementById('appsModalBody');
    if (!body) return;
    const cats = ['PDF & Docs', 'Image & QR', 'Calculators & Time'];
    body.innerHTML = cats.map(cat => {
      const list = window.AT_TOOLS.filter(t => t.category === cat);
      return `
        <div class="apps-cat-title">${cat}</div>
        <div class="apps-grid-mini">
          ${list.map(t => `
            <a class="app-mini-link ${t.id === CURRENT_ID ? 'active' : ''}" href="${t.url}">
              <span class="sticker-box-sm">${t.icon}</span>
              <span>${t.name}</span>
            </a>
          `).join('')}
        </div>
      `;
    }).join('');
  }

  // Render All 16 Tools Directory Grid
  let activeCat = 'All';
  window.renderAllToolsGrid = function () {
    const grid = document.getElementById('allToolsGrid');
    if (!grid) return;
    const q = (document.getElementById('toolsSearchInput')?.value || '').trim().toLowerCase();
    const filtered = window.AT_TOOLS.filter(t => {
      const matchCat = activeCat === 'All' || t.category === activeCat;
      const matchQ = !q || t.name.toLowerCase().includes(q) || t.short.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    if (!filtered.length) {
      grid.innerHTML = '<p style="grid-column:1/-1;color:var(--muted);text-align:center;padding:16px;">No matching tools found.</p>';
      return;
    }
    grid.innerHTML = filtered.map(t => `
      <a class="tool-tile ${t.id === CURRENT_ID ? 'active' : ''}" href="${t.url}">
        <div class="tile-sticker">${t.icon}</div>
        <div class="tile-name">${t.name}</div>
        <div class="tile-desc">${t.short}</div>
      </a>
    `).join('');
  };

  window.setToolsCat = function (cat, btn) {
    activeCat = cat;
    document.querySelectorAll('.cat-filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderAllToolsGrid();
  };

  // Drawer & 9-Dot Popover Toggles
  window.openDrawer = function () {
    closeAppsModal();
    document.getElementById('sideDrawer')?.classList.add('open');
    document.getElementById('drawerBackdrop')?.classList.add('open');
  };

  window.closeDrawer = function () {
    document.getElementById('sideDrawer')?.classList.remove('open');
    document.getElementById('drawerBackdrop')?.classList.remove('open');
  };

  window.toggleAppsModal = function () {
    closeDrawer();
    const m = document.getElementById('appsModal');
    const b = document.getElementById('appsBackdrop');
    if (!m) return;
    const willOpen = !m.classList.contains('open');
    m.classList.toggle('open', willOpen);
    b?.classList.toggle('open', willOpen);
  };

  window.closeAppsModal = function () {
    document.getElementById('appsModal')?.classList.remove('open');
    document.getElementById('appsBackdrop')?.classList.remove('open');
  };

  // Profile Photo, Name & Auth State (localStorage)
  const DEFAULT_AVATAR_SVG = `<svg viewBox="0 0 64 64" width="44" height="44" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="24" r="12" fill="#8b5cf6" opacity="0.28"/><path d="M12 54c2-11 10-16 20-16s18 5 20 16" fill="#7c3aed" opacity="0.28"/></svg>`;

  function loadProfile() {
    const circle = document.getElementById('profileAvatarCircle');
    const nameInput = document.getElementById('profileNameInput');
    const removeBtn = document.getElementById('removePhotoBtn');
    const savedImg = localStorage.getItem('at_profile_photo');
    const savedName = localStorage.getItem('at_profile_name') || 'Guest User';
    const savedEmail = localStorage.getItem('at_profile_email') || '';

    if (nameInput) nameInput.value = savedName;
    if (circle) {
      if (savedImg) {
        circle.innerHTML = `<img src="${savedImg}" alt="Profile photo" referrerpolicy="no-referrer" />`;
        if (removeBtn) removeBtn.style.display = 'inline-block';
      } else {
        circle.innerHTML = DEFAULT_AVATAR_SVG;
        if (removeBtn) removeBtn.style.display = 'none';
      }
    }

    // Email badge inside profile card
    const profileCard = document.querySelector('.profile-card');
    if (profileCard) {
      let emailEl = document.getElementById('profileEmailBadge');
      if (!emailEl) {
        emailEl = document.createElement('div');
        emailEl.id = 'profileEmailBadge';
        emailEl.className = 'profile-email-badge';
        const actionsEl = profileCard.querySelector('.profile-actions');
        if (actionsEl) profileCard.insertBefore(emailEl, actionsEl);
        else profileCard.appendChild(emailEl);
      }
      emailEl.textContent = savedEmail ? savedEmail : '';
      emailEl.style.display = savedEmail ? 'block' : 'none';
    }

    renderDrawerAuthBox();
  }

  function renderDrawerAuthBox() {
    const sideDrawer = document.getElementById('sideDrawer');
    if (!sideDrawer) return;
    let authBox = sideDrawer.querySelector('.drawer-auth-box');
    if (!authBox) {
      authBox = document.createElement('div');
      authBox.className = 'drawer-auth-box';
      sideDrawer.appendChild(authBox);
    }
    const isLoggedIn = Boolean(localStorage.getItem('at_profile_email'));
    if (isLoggedIn) {
      authBox.innerHTML = `
        <button type="button" class="btn-outline" style="flex:1;" onclick="logoutLocalUser()">🚪 Sign Out</button>
      `;
    } else {
      authBox.innerHTML = `
        <button type="button" class="btn-outline" style="flex:1;" onclick="openAuthModal('login')">Log In</button>
        <button type="button" class="btn-grad" style="flex:1;padding:10px 12px;" onclick="openAuthModal('signup')">Sign Up</button>
      `;
    }
  }

  window.logoutLocalUser = function () {
    localStorage.removeItem('at_profile_email');
    localStorage.removeItem('at_profile_provider');
    localStorage.setItem('at_profile_name', 'Guest User');
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try { window.google.accounts.id.disableAutoSelect(); } catch (e) {}
    }
    loadProfile();
    showToast('Signed out successfully');
  };

  window.handleProfilePhotoUpload = function (input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        const c = document.createElement('canvas');
        const size = 180;
        c.width = size; c.height = size;
        const ctx = c.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const dataUrl = c.toDataURL('image/jpeg', 0.85);
        localStorage.setItem('at_profile_photo', dataUrl);
        loadProfile();
        showToast('Profile photo updated!');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
    input.value = '';
  };

  window.removeProfilePhoto = function () {
    localStorage.removeItem('at_profile_photo');
    loadProfile();
    showToast('Profile photo removed');
  };

  window.saveProfileName = function (val) {
    localStorage.setItem('at_profile_name', val.trim() || 'Guest User');
  };

  // Build / Upgrade Auth Modal with Direct "Continue with Google" option on ALL pages
  const GOOGLE_G_SVG = `<svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;

  function ensureAuthModal() {
    let modal = document.getElementById('authModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'modal-overlay';
      modal.id = 'authModal';
      modal.onclick = function (e) { if (e.target.id === 'authModal') closeAuthModal(); };
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div class="modal-box">
        <div class="modal-head">
          <h3 id="authModalTitle">Log In to Adventures Tools</h3>
          <button type="button" class="icon-btn" style="width:32px;height:32px;" onclick="closeAuthModal()">✕</button>
        </div>

        <div class="auth-tabs">
          <button type="button" class="auth-tab-btn active" id="tabLoginBtn" onclick="switchAuthTab('login')">Log In</button>
          <button type="button" class="auth-tab-btn" id="tabSignupBtn" onclick="switchAuthTab('signup')">Sign Up</button>
        </div>

        <!-- Real Google Sign-In Container (used when AT_GOOGLE_CLIENT_ID is set) -->
        <div id="googleRealBtnWrap" style="display:none;justify-content:center;margin-bottom:6px;"></div>

        <!-- Styled Direct Google Login Button -->
        <button type="button" class="btn-google" id="googleFallbackBtn" onclick="startGoogleLogin()">
          ${GOOGLE_G_SVG}
          <span id="googleBtnLabel">Continue with Google</span>
        </button>

        <div class="auth-divider">or continue with email</div>

        <form onsubmit="submitLocalAuth(event)" style="display:flex;flex-direction:column;gap:12px;">
          <div class="field-group" id="authNameGroup">
            <label class="field-label" for="authNameInput">Full Name</label>
            <input type="text" id="authNameInput" class="field-input" placeholder="Enter your name" required />
          </div>
          <div class="field-group">
            <label class="field-label" for="authEmailInput">Email Address</label>
            <input type="email" id="authEmailInput" class="field-input" placeholder="you@gmail.com" required />
          </div>
          <button type="submit" class="btn-grad" id="authSubmitBtn">Log In</button>
        </form>
        <p style="margin-top:12px;font-size:0.75rem;color:var(--muted);text-align:center;">
          🛡️ Your files always stay 100% private on your device.
        </p>
      </div>
    `;
  }

  window.switchAuthTab = function (mode) {
    const isSignup = mode === 'signup';
    document.getElementById('tabLoginBtn')?.classList.toggle('active', !isSignup);
    document.getElementById('tabSignupBtn')?.classList.toggle('active', isSignup);
    const title = document.getElementById('authModalTitle');
    const gLabel = document.getElementById('googleBtnLabel');
    const sBtn = document.getElementById('authSubmitBtn');
    if (title) title.textContent = isSignup ? 'Create Your Account' : 'Welcome Back';
    if (gLabel) gLabel.textContent = isSignup ? 'Sign up with Google' : 'Continue with Google';
    if (sBtn) sBtn.textContent = isSignup ? 'Create Account' : 'Log In';
  };

  function decodeJwtPayload(token) {
    try {
      const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(decodeURIComponent(escape(window.atob(base64))));
    } catch (e) {
      return null;
    }
  }

  function initGoogleIdentityServices() {
    const clientId = (window.AT_GOOGLE_CLIENT_ID || '').trim();
    if (!clientId) return;
    if (!document.getElementById('gsiScript')) {
      const s = document.createElement('script');
      s.id = 'gsiScript';
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.defer = true;
      s.onload = renderRealGoogleButton;
      document.head.appendChild(s);
    } else if (window.google && window.google.accounts) {
      renderRealGoogleButton();
    }
  }

  function renderRealGoogleButton() {
    const clientId = (window.AT_GOOGLE_CLIENT_ID || '').trim();
    if (!clientId || !window.google || !window.google.accounts) return;
    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: function (response) {
        const data = decodeJwtPayload(response.credential);
        if (data) {
          localStorage.setItem('at_profile_name', data.name || 'Google User');
          localStorage.setItem('at_profile_email', data.email || '');
          localStorage.setItem('at_profile_provider', 'google');
          if (data.picture) localStorage.setItem('at_profile_photo', data.picture);
          loadProfile();
          closeAuthModal();
          showToast(`Signed in with Google as ${data.name || data.email}!`);
        }
      }
    });
    const wrap = document.getElementById('googleRealBtnWrap');
    const fb = document.getElementById('googleFallbackBtn');
    if (wrap) {
      wrap.innerHTML = '';
      wrap.style.display = 'flex';
      window.google.accounts.id.renderButton(wrap, {
        theme: document.documentElement.classList.contains('at-dark') ? 'filled_black' : 'outline',
        size: 'large',
        width: 340,
        shape: 'pill',
        text: 'continue_with'
      });
      if (fb) fb.style.display = 'none';
    }
  }

  window.startGoogleLogin = function () {
    const clientId = (window.AT_GOOGLE_CLIENT_ID || '').trim();
    if (clientId && window.google && window.google.accounts) {
      window.google.accounts.id.prompt();
      return;
    }
    // Smooth instant Gmail quick-login fallback until Google Client ID is added
    const emailInput = document.getElementById('authEmailInput');
    const nameInput = document.getElementById('authNameInput');
    const typedEmail = (emailInput?.value || '').trim();
    if (typedEmail && typedEmail.includes('@')) {
      const name = (nameInput?.value || '').trim() || typedEmail.split('@')[0];
      localStorage.setItem('at_profile_name', name);
      localStorage.setItem('at_profile_email', typedEmail);
      localStorage.setItem('at_profile_provider', 'google');
      loadProfile();
      closeAuthModal();
      showToast(`Signed in as ${name}!`);
    } else {
      if (emailInput) {
        emailInput.focus();
        emailInput.placeholder = 'Enter your @gmail.com address';
      }
      showToast('Enter your Gmail below (or add Google Client ID in common.js for 1-click popup)');
    }
  };

  window.openAuthModal = function (mode) {
    closeDrawer();
    ensureAuthModal();
    switchAuthTab(mode === 'signup' ? 'signup' : 'login');
    document.getElementById('authModal')?.classList.add('open');
    initGoogleIdentityServices();
  };

  window.closeAuthModal = function () {
    document.getElementById('authModal')?.classList.remove('open');
  };

  window.submitLocalAuth = function (e) {
    e.preventDefault();
    const name = (document.getElementById('authNameInput')?.value || '').trim();
    const email = (document.getElementById('authEmailInput')?.value || '').trim();
    if (name) localStorage.setItem('at_profile_name', name);
    if (email) localStorage.setItem('at_profile_email', email);
    loadProfile();
    closeAuthModal();
    showToast(`Welcome, ${name || 'User'}!`);
  };

  // Contact Us -> Redirect to Gmail
  window.submitContactForm = function (e) {
    e.preventDefault();
    const name = (document.getElementById('contactName')?.value || '').trim();
    const cat = document.getElementById('contactType')?.value || 'Feedback';
    const msg = (document.getElementById('contactMsg')?.value || '').trim();
    if (!name || !msg) {
      showToast('Please enter your name and message.');
      return;
    }
    const to = 'adventurestools.contact@gmail.com';
    const subject = encodeURIComponent(`[Adventures Tools - ${cat}] from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nCategory: ${cat}\nPage: ${window.location.href}\n\nMessage:\n${msg}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
    const mailtoUrl = `mailto:${to}?subject=${subject}&body=${body}`;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = mailtoUrl;
    } else {
      window.open(gmailUrl, '_blank', 'noopener');
    }
    showToast('Opening Gmail...');
  };

  // Shared Download Helper
  window.downloadBlob = function (blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  };

  window.formatBytes = function (bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  // Upgrade Left Menu Drawer & Footer consistently on ALL 20 pages
  function enhanceMenuAndFooter() {
    const sideDrawer = document.getElementById('sideDrawer');
    const drawerNav = document.querySelector('.drawer-nav');

    // Add local privacy counter pill right under profile card
    if (sideDrawer && !document.getElementById('drawerStatPill')) {
      const profileCard = sideDrawer.querySelector('.profile-card');
      if (profileCard) {
        const pill = document.createElement('div');
        pill.id = 'drawerStatPill';
        pill.className = 'drawer-stat-pill';
        const cnt = localStorage.getItem('at_processed_count') || '0';
        pill.innerHTML = `<span>🛡️ Local Tasks Done</span><strong id="drawerCountVal" style="color:var(--purple);">${cnt}</strong>`;
        profileCard.insertAdjacentElement('afterend', pill);
      }
    }


    // Normalize Home link label across all tool pages
    if (drawerNav) {
      const homeLink = drawerNav.querySelector('a[href="/"]');
      if (homeLink && homeLink.textContent.includes('JPG to PDF')) {
        homeLink.textContent = '🏠 Home';
      }
    }

    if (drawerNav && !drawerNav.dataset.atEnhanced) {
      drawerNav.dataset.atEnhanced = '1';

      // Quick Utility Actions (Dark Mode, Share, Clear Cache)
      const utilGroup = document.createElement('div');
      utilGroup.style.cssText = 'margin-top:8px;padding-top:8px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:4px;';
      utilGroup.innerHTML = `
        <div class="drawer-section-label">Quick Actions</div>
        <button type="button" class="drawer-link" id="drawerThemeBtn" onclick="toggleThemeMode()">🌙 Switch to Dark Mode</button>
        <button type="button" class="drawer-link" onclick="shareAdventuresTools()">🔗 Share Website</button>
        <a class="drawer-link" href="/#contact-us" onclick="closeDrawer()">✉️ Contact &amp; Feedback</a>
      `;
      drawerNav.appendChild(utilGroup);

      // Support & Legal Links (only add if not already present)
      if (!drawerNav.querySelector('a[href="/help"]')) {
        const legalGroup = document.createElement('div');
        legalGroup.className = 'at-legal-drawer-group';
        legalGroup.style.cssText = 'margin-top:8px;padding-top:8px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:4px;';
        legalGroup.innerHTML = `
          <div class="drawer-section-label">Support &amp; Legal</div>
          <a class="drawer-link" href="/help">❓ Help &amp; FAQ</a>
          <a class="drawer-link" href="/privacy-policy">🔒 Privacy Policy</a>
          <a class="drawer-link" href="/terms">📜 Terms of Service</a>
          <a class="drawer-link" href="/disclaimer">⚖️ Disclaimer</a>
        `;
        drawerNav.appendChild(legalGroup);
      }
    }

    updateThemeMenuLabel();
    renderDrawerAuthBox();

    // Footer Links
    const footer = document.querySelector('.site-footer');
    if (footer && !footer.querySelector('.legal-footer-links')) {
      const nav = document.createElement('div');
      nav.className = 'legal-footer-links';
      nav.style.cssText = 'margin-top:10px;display:flex;justify-content:center;flex-wrap:wrap;gap:14px;font-size:0.82rem;font-weight:700;';
      nav.innerHTML = `
        <a href="/help" style="color:var(--purple);">Help</a>
        <span style="opacity:0.4;">•</span>
        <a href="/privacy-policy" style="color:var(--purple);">Privacy Policy</a>
        <span style="opacity:0.4;">•</span>
        <a href="/terms" style="color:var(--purple);">Terms of Service</a>
        <span style="opacity:0.4;">•</span>
        <a href="/disclaimer" style="color:var(--purple);">Disclaimer</a>
      `;
      footer.appendChild(nav);
    }
  }

  // Replace old SVG header logo with new /favicon.png across ALL pages
  function applyHeaderLogo() {
    document.querySelectorAll('.brand-link .brand-svg').forEach(el => {
      if (el.tagName.toLowerCase() === 'img') return;
      const img = document.createElement('img');
      img.src = '/favicon.png';
      img.alt = 'Adventures Tools Logo';
      img.className = 'brand-svg';
      img.style.objectFit = 'contain';
      el.replaceWith(img);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyHeaderLogo();
    injectExtraStyles();
    recordRecent(CURRENT_ID);
    ensureAuthModal();
    loadProfile();
    renderReturnBar();
    renderAppsMenu();
    renderAllToolsGrid();
    enhanceMenuAndFooter();

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeDrawer();
        closeAppsModal();
        closeAuthModal();
      }
    });
  });
})();
