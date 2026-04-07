// ─── Auth State ──────────────────────────────────────────────────────────────
const Auth = {
  getUser() {
    try { return JSON.parse(localStorage.getItem('wdt_user')); } catch { return null; }
  },
  login(user) {
    localStorage.setItem('wdt_user', JSON.stringify(user));
  },
  logout() {
    localStorage.removeItem('wdt_user');
    window.location.href = 'index.html';
  },
  isLoggedIn() {
    return !!this.getUser();
  },
  isAdmin() {
    const u = this.getUser();
    return u && u.role === 'admin';
  }
};

// ─── Nav Rendering ────────────────────────────────────────────────────────────
function renderNav(activePage) {
  const user = Auth.getUser();
  const navEl = document.querySelector('.nav-inner');
  if (!navEl) return;

  const links = [
    { href: 'map.html',     label: '지도 탐색',     key: 'map'       },
    { href: 'projects.html',label: '프로젝트',       key: 'projects'  },
    { href: 'commission.html', label: '의뢰하기',   key: 'commission'},
  ];

  const linksHTML = links.map(l =>
    `<a href="${l.href}" class="${activePage === l.key ? 'active' : ''}">${l.label}</a>`
  ).join('');

  let actionsHTML = '';
  if (user) {
    actionsHTML = `
      <div class="nav-user">
        <span class="nav-user-name">${user.name}</span>
        ${user.role === 'admin' ? `<a href="admin.html" class="btn btn-sm btn-secondary">관리자</a>` : ''}
        <a href="mypage.html" class="btn btn-sm btn-ghost">마이페이지</a>
        <button onclick="Auth.logout()" class="btn btn-sm btn-ghost">로그아웃</button>
      </div>`;
  } else {
    actionsHTML = `
      <a href="login.html" class="btn btn-sm btn-ghost">로그인</a>
      <a href="signup.html" class="btn btn-sm btn-primary">회원가입</a>`;
  }

  navEl.innerHTML = `
    <a href="index.html" class="nav-logo">스튜디오 <span>우당탕탕</span></a>
    <nav class="nav-links">${linksHTML}</nav>
    <div class="nav-actions">${actionsHTML}</div>`;
}

// ─── Toast Notifications ──────────────────────────────────────────────────────
function showToast(message, type = 'default', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function openModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) overlay.classList.add('open');
}
function closeModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) overlay.classList.remove('open');
}
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
  if (e.target.classList.contains('modal-close')) {
    e.target.closest('.modal-overlay').classList.remove('open');
  }
});

// ─── Helpers ──────────────────────────────────────────────────────────────────
function makeGradient(color) {
  return `linear-gradient(135deg, ${color} 0%, ${darken(color, 20)} 100%)`;
}
function darken(hex, amount) {
  const n = parseInt(hex.replace('#',''), 16);
  const r = Math.max(0, (n >> 16) - amount);
  const g = Math.max(0, ((n >> 8) & 0xff) - amount);
  const b = Math.max(0, (n & 0xff) - amount);
  return `#${((r<<16)|(g<<8)|b).toString(16).padStart(6,'0')}`;
}
function avatarColors() {
  return ['#C8552A','#4A7060','#6A5A8A','#7A5545','#4A7A3A','#8A6A3A'];
}
function getAvatarColor(str) {
  const colors = avatarColors();
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

// ─── Application storage ──────────────────────────────────────────────────────
const AppStore = {
  getApplications() {
    try { return JSON.parse(localStorage.getItem('wdt_applications')) || []; } catch { return []; }
  },
  addApplication(app) {
    const apps = this.getApplications();
    app.id = Date.now();
    app.date = new Date().toLocaleDateString('ko-KR').replace(/\. /g, '.').replace('.', '.');
    apps.push(app);
    localStorage.setItem('wdt_applications', JSON.stringify(apps));
    return app;
  },
  getUserApplications(userId) {
    return this.getApplications().filter(a => a.userId === userId);
  },
  getProjectApplications(projectId) {
    return this.getApplications().filter(a => a.projectId === parseInt(projectId));
  },
  updateStatus(id, status) {
    const apps = this.getApplications();
    const idx = apps.findIndex(a => a.id === id);
    if (idx !== -1) { apps[idx].status = status; localStorage.setItem('wdt_applications', JSON.stringify(apps)); }
  },
  hasApplied(projectId, userId) {
    return this.getApplications().some(a => a.projectId === parseInt(projectId) && a.userId === userId);
  }
};

// ─── Commission storage ───────────────────────────────────────────────────────
const CommissionStore = {
  getAll() {
    try { return JSON.parse(localStorage.getItem('wdt_commissions')) || []; } catch { return []; }
  },
  add(commission) {
    const list = this.getAll();
    commission.id = Date.now();
    commission.status = 'pending';
    commission.date = new Date().toLocaleDateString('ko-KR');
    list.push(commission);
    localStorage.setItem('wdt_commissions', JSON.stringify(list));
    return commission;
  },
  updateStatus(id, status) {
    const list = this.getAll();
    const idx = list.findIndex(c => c.id === id);
    if (idx !== -1) { list[idx].status = status; localStorage.setItem('wdt_commissions', JSON.stringify(list)); }
  }
};
