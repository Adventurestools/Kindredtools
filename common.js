/* Adventures Tools — Shared Navigation, Profile, Retention & Contact Logic */
window.AT_TOOLS = [{"id": "jpg-to-pdf", "url": "/", "name": "JPG to PDF", "short": "Convert photos to a clean PDF in seconds", "category": "PDF & Docs", "icon": "🖼️"}, {"id": "pdf-to-jpg", "url": "/pdf-to-jpg", "name": "PDF to JPG", "short": "Extract every PDF page as crisp JPG images", "category": "PDF & Docs", "icon": "📄"}, {"id": "merge-pdf", "url": "/merge-pdf", "name": "Merge PDF", "short": "Combine multiple PDFs into one file", "category": "PDF & Docs", "icon": "📑"}, {"id": "split-pdf", "url": "/split-pdf", "name": "Split PDF", "short": "Extract specific pages or split every page", "category": "PDF & Docs", "icon": "✂️"}, {"id": "rotate-pdf", "url": "/rotate-pdf", "name": "Rotate PDF", "short": "Fix upside-down or sideways PDF pages", "category": "PDF & Docs", "icon": "🔄"}, {"id": "text-to-pdf", "url": "/text-to-pdf", "name": "Text / Doc to PDF", "short": "Turn plain text or .txt files into clean PDFs", "category": "PDF & Docs", "icon": "📝"}, {"id": "compress", "url": "/compress", "name": "Compress Image", "short": "Shrink images to exact KB (20KB, 50KB, 100KB)", "category": "Image & QR", "icon": "🗜️"}, {"id": "image-resizer", "url": "/image-resizer", "name": "Image Resizer", "short": "Resize photos by exact pixels, %, or presets", "category": "Image & QR", "icon": "📐"}, {"id": "image-converter", "url": "/image-converter", "name": "Image Format Converter", "short": "Bulk convert JPG, PNG, and WEBP instantly", "category": "Image & QR", "icon": "🔁"}, {"id": "bg-remover", "url": "/bg-remover", "name": "BG Remover", "short": "Remove solid backgrounds & export transparent PNG", "category": "Image & QR", "icon": "🪄"}, {"id": "qr-generator", "url": "/qr-generator", "name": "QR Code Generator", "short": "Create custom QR codes for URL, Wi-Fi, WhatsApp", "category": "Image & QR", "icon": "📱"}, {"id": "loan-emi", "url": "/loan-emi", "name": "Loan EMI Calculator", "short": "Calculate monthly EMI, total interest & schedule", "category": "Calculators & Time", "icon": "🏦"}, {"id": "age-calculator", "url": "/age-calculator", "name": "Age Calculator", "short": "Exact age, birth day facts, Driver No & Lucky Color", "category": "Calculators & Time", "icon": "⏳"}, {"id": "unit-converter", "url": "/unit-converter", "name": "Unit Converter", "short": "Convert Length, Weight, Temp, Area, Volume & Data", "category": "Calculators & Time", "icon": "⚖️"}, {"id": "timer", "url": "/timer", "name": "Timer", "short": "Countdown timer with alerts & Rotate Fullscreen", "category": "Calculators & Time", "icon": "⏱️"}, {"id": "stopwatch", "url": "/stopwatch", "name": "Stopwatch", "short": "Precision lap stopwatch with CSV export & Fullscreen", "category": "Calculators & Time", "icon": "⏲️"}];

(function () {
  const CURRENT_ID = document.body.dataset.toolId || 'jpg-to-pdf';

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
    window._atToastT = setTimeout(() => el.classList.remove('show'), 2600);
  };

  // Local Privacy Counter
  window.incrementProcessedCount = function (count = 1) {
    const cur = parseInt(localStorage.getItem('at_processed_count') || '0', 10) + count;
    localStorage.setItem('at_processed_count', String(cur));
    const el = document.getElementById('privacyCountVal');
    if (el) el.textContent = cur;
  };

  // Record Recently Used
  function recordRecent(id) {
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
    injectMenuAndFooterLinks();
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

  // Profile Photo & Name (localStorage)
  const DEFAULT_AVATAR_SVG = `<svg viewBox="0 0 64 64" width="44" height="44" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="24" r="12" fill="#8b5cf6" opacity="0.28"/><path d="M12 54c2-11 10-16 20-16s18 5 20 16" fill="#7c3aed" opacity="0.28"/></svg>`;

  function loadProfile() {
    const circle = document.getElementById('profileAvatarCircle');
    const nameInput = document.getElementById('profileNameInput');
    const removeBtn = document.getElementById('removePhotoBtn');
    const savedImg = localStorage.getItem('at_profile_photo');
    const savedName = localStorage.getItem('at_profile_name') || 'Guest User';

    if (nameInput) nameInput.value = savedName;
    if (circle) {
      if (savedImg) {
        circle.innerHTML = `<img src="${savedImg}" alt="Profile photo" />`;
        if (removeBtn) removeBtn.style.display = 'inline-block';
      } else {
        circle.innerHTML = DEFAULT_AVATAR_SVG;
        if (removeBtn) removeBtn.style.display = 'none';
      }
    }
  }

  window.handleProfilePhotoUpload = function (input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      // Resize thumbnail to keep localStorage fast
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

  // Local Auth Modal
  window.openAuthModal = function (mode) {
    closeDrawer();
    const title = document.getElementById('authModalTitle');
    if (title) title.textContent = mode === 'signup' ? 'Create Local Profile' : 'Sign In';
    document.getElementById('authModal')?.classList.add('open');
  };

  window.closeAuthModal = function () {
    document.getElementById('authModal')?.classList.remove('open');
  };

  window.submitLocalAuth = function (e) {
    e.preventDefault();
    const name = document.getElementById('authNameInput')?.value.trim();
    if (name) {
      localStorage.setItem('at_profile_name', name);
      loadProfile();
    }
    closeAuthModal();
    showToast('Profile saved on this device!');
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


  // Auto-inject Help, Privacy Policy, Terms & Disclaimer into Left Menu Drawer & Footer on every page
  function injectMenuAndFooterLinks() {
    // 1. Left Slide-Out Menu Drawer
    const drawerNav = document.querySelector('.drawer-nav');
    if (drawerNav && !drawerNav.querySelector('.at-legal-drawer-group')) {
      const hasHelp = drawerNav.querySelector('a[href="/help"]');
      if (!hasHelp) {
        const divider = document.createElement('div');
        divider.className = 'at-legal-drawer-group';
        divider.style.cssText = 'margin-top:8px;padding-top:8px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:4px;';
        divider.innerHTML = `
          <a class="drawer-link" href="/help">❓ Help &amp; FAQ</a>
          <a class="drawer-link" href="/privacy-policy">🔒 Privacy Policy</a>
          <a class="drawer-link" href="/terms">📜 Terms of Service</a>
          <a class="drawer-link" href="/disclaimer">⚖️ Disclaimer</a>
        `;
        drawerNav.appendChild(divider);
      }
    }

    // 2. Footer Links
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

  document.addEventListener('DOMContentLoaded', () => {
    recordRecent(CURRENT_ID);
    loadProfile();
    renderReturnBar();
    renderAppsMenu();
    renderAllToolsGrid();
    injectMenuAndFooterLinks();

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeDrawer();
        closeAppsModal();
        closeAuthModal();
      }
    });
  });
})();
