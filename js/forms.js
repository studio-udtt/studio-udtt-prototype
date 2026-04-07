// ─── Login ────────────────────────────────────────────────────────────────────
function initLogin() {
  renderNav('');
  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.email.value.trim();
    const password = form.password.value;

    if (!email || !password) { showToast('이메일과 비밀번호를 입력해주세요', 'error'); return; }

    // Admin login
    if (email === 'admin@wudangtang.com' && password === 'admin1234') {
      Auth.login({ id: 'admin', name: '관리자', email, role: 'admin' });
      showToast('관리자로 로그인되었습니다', 'success');
      setTimeout(() => location.href = 'admin.html', 800);
      return;
    }

    // Regular user (any email/pw combo registers as user for demo)
    const users = JSON.parse(localStorage.getItem('wdt_users') || '[]');
    const found = users.find(u => u.email === email);
    if (!found) { showToast('등록되지 않은 이메일입니다', 'error'); return; }
    if (found.password !== password) { showToast('비밀번호가 올바르지 않습니다', 'error'); return; }

    Auth.login({ id: found.id, name: found.name, email: found.email, role: 'user' });
    showToast(`${found.name}님, 환영합니다!`, 'success');
    setTimeout(() => {
      const redirect = new URLSearchParams(location.search).get('redirect');
      location.href = redirect || 'index.html';
    }, 800);
  });
}

// ─── Signup ───────────────────────────────────────────────────────────────────
function initSignup() {
  renderNav('');
  const form = document.getElementById('signupForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = form.signupName.value.trim();
    const email = form.signupEmail.value.trim();
    const pw    = form.signupPw.value;
    const pw2   = form.signupPw2.value;

    if (!name || !email || !pw) { showToast('모든 항목을 입력해주세요', 'error'); return; }
    if (pw !== pw2) { showToast('비밀번호가 일치하지 않습니다', 'error'); return; }
    if (pw.length < 6) { showToast('비밀번호는 6자 이상이어야 합니다', 'error'); return; }

    const users = JSON.parse(localStorage.getItem('wdt_users') || '[]');
    if (users.find(u => u.email === email)) { showToast('이미 등록된 이메일입니다', 'error'); return; }

    const user = { id: `user_${Date.now()}`, name, email, password: pw, role: 'user' };
    users.push(user);
    localStorage.setItem('wdt_users', JSON.stringify(users));

    Auth.login({ id: user.id, name, email, role: 'user' });
    showToast('회원가입이 완료되었습니다! 🎉', 'success');
    setTimeout(() => location.href = 'index.html', 800);
  });
}

// ─── Commission ───────────────────────────────────────────────────────────────
function initCommission() {
  renderNav('commission');
  const form = document.getElementById('commissionForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = {
      name:        form.cName.value.trim(),
      email:       form.cEmail.value.trim(),
      phone:       form.cPhone.value.trim(),
      location:    form.cLocation.value.trim(),
      type:        form.cType.value,
      size:        form.cSize.value,
      description: form.cDesc.value.trim(),
      deadline:    form.cDeadline.value
    };

    if (!data.name || !data.email || !data.location || !data.description) {
      showToast('필수 항목을 모두 입력해주세요', 'error'); return;
    }

    CommissionStore.add(data);
    document.getElementById('commissionFormWrap').style.display = 'none';
    document.getElementById('commissionSuccess').style.display = 'block';
  });
}

// ─── Mypage ───────────────────────────────────────────────────────────────────
function initMypage() {
  renderNav('');
  const user = Auth.getUser();
  if (!user) { location.href = 'login.html'; return; }

  document.getElementById('mypageName').textContent  = user.name;
  document.getElementById('mypageEmail').textContent = user.email;
  document.getElementById('mypageAvatar').textContent = user.name[0];
  document.getElementById('mypageAvatar').style.background = getAvatarColor(user.name);

  renderMyApplications(user);
  renderProfileForm(user);
  setupMypageTabs();
}

function renderMyApplications(user) {
  const myApps = AppStore.getUserApplications(user.id);
  const container = document.getElementById('myApplications');
  if (!container) return;

  if (myApps.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">📋</div><p>신청한 프로젝트가 없습니다</p></div>`;
    return;
  }

  container.innerHTML = myApps.map(app => {
    const project = getProjectById(app.projectId);
    const color = project ? project.color : '#888';
    const statusLabels = { pending: '검토 중', approved: '승인', rejected: '거절' };
    const statusLabel = statusLabels[app.status] || app.status;
    return `
      <div class="application-card">
        <div class="application-color" style="background:${makeGradient(color)}"></div>
        <div class="application-info">
          <div class="application-title">${app.projectTitle || app.projectId}</div>
          <div class="application-meta">
            <span>역할: ${app.role}</span>
            <span>신청일: ${app.date}</span>
          </div>
        </div>
        <div class="application-status">
          <span class="badge badge-${app.status}">${statusLabel}</span>
        </div>
      </div>`;
  }).join('');
}

function renderProfileForm(user) {
  const form = document.getElementById('profileForm');
  if (!form) return;
  form.profileName.value  = user.name;
  form.profileEmail.value = user.email;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const updated = { ...user, name: form.profileName.value.trim() };
    Auth.login(updated);
    // update in user store
    const users = JSON.parse(localStorage.getItem('wdt_users') || '[]');
    const idx = users.findIndex(u => u.id === updated.id);
    if (idx !== -1) { users[idx].name = updated.name; localStorage.setItem('wdt_users', JSON.stringify(users)); }
    showToast('프로필이 수정되었습니다', 'success');
    document.getElementById('mypageName').textContent = updated.name;
    document.getElementById('mypageAvatar').textContent = updated.name[0];
  });
}

function setupMypageTabs() {
  document.querySelectorAll('.mypage-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.mypage-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.mypage-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.panel).classList.add('active');
    });
  });
}
