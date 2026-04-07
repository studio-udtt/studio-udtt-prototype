// ─── Admin Page ───────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderNav('');
  const user = Auth.getUser();
  if (!user || user.role !== 'admin') {
    showToast('관리자 권한이 필요합니다', 'error');
    setTimeout(() => location.href = 'login.html', 1000);
    return;
  }

  setupAdminNav();
  renderDashboard();
  renderProjectsPanel();
  renderApplicationsPanel();
  renderCommissionsPanel();
  renderArchivePanel();

  // Update badge counts
  updateBadges();
});

function setupAdminNav() {
  document.querySelectorAll('.admin-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.admin-nav-link').forEach(l => l.classList.remove('active'));
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
      link.classList.add('active');
      const panel = document.getElementById(link.dataset.panel);
      if (panel) panel.classList.add('active');
    });
  });
}

function updateBadges() {
  const pendingApps = AppStore.getApplications().filter(a => a.status === 'pending').length;
  const allCommissions = CommissionStore.getAll();
  const pendingComm = allCommissions.filter(c => c.status === 'pending').length;

  const appBadge  = document.getElementById('appBadge');
  const commBadge = document.getElementById('commBadge');
  if (appBadge)  appBadge.textContent  = pendingApps;
  if (commBadge) commBadge.textContent = pendingComm + COMMISSIONS.filter(c => c.status === 'pending').length;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function renderDashboard() {
  const allApps = AppStore.getApplications();
  const allComm = [...COMMISSIONS, ...CommissionStore.getAll()];
  const recruiting = PROJECTS.filter(p => p.status === 'recruiting').length;

  document.getElementById('statTotalProjects').textContent = PROJECTS.length;
  document.getElementById('statRecruiting').textContent = recruiting;
  document.getElementById('statApplications').textContent = allApps.length;
  document.getElementById('statCommissions').textContent = allComm.length;

  // Recent activity
  const activityEl = document.getElementById('recentActivity');
  if (activityEl) {
    const items = [
      ...allApps.slice(-3).map(a => ({ type: '참여 신청', name: a.name, desc: a.projectTitle || '프로젝트', date: a.date, color: '#2B7049' })),
      ...allComm.slice(-2).map(c => ({ type: '의뢰 접수', name: c.name, desc: c.location, date: c.date, color: '#C8552A' }))
    ].slice(-5);

    activityEl.innerHTML = items.length === 0
      ? `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:24px">활동 내역이 없습니다</td></tr>`
      : items.reverse().map(item => `
        <tr>
          <td><span class="badge" style="background:${item.color}20;color:${item.color}">${item.type}</span></td>
          <td class="name">${item.name}</td>
          <td style="color:var(--text-secondary)">${item.desc}</td>
          <td style="color:var(--text-muted)">${item.date || '-'}</td>
        </tr>`).join('');
  }
}

// ─── Projects Panel ───────────────────────────────────────────────────────────
function renderProjectsPanel() {
  const tbody = document.getElementById('projectsTableBody');
  if (!tbody) return;

  tbody.innerHTML = PROJECTS.map(p => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:12px">
          <div class="project-color-dot" style="background:${makeGradient(p.color)}">${p.title[0]}</div>
          <div>
            <div class="name">${p.title}</div>
            <div class="sub">${p.location.address.split(' ').slice(0,3).join(' ')}</div>
          </div>
        </div>
      </td>
      <td>${p.category}</td>
      <td><span class="badge ${getStatusClass(p.status)}">${getStatusLabel(p.status)}</span></td>
      <td>${p.participants}${p.status === 'recruiting' ? ' / ' + p.maxParticipants : ''}명</td>
      <td>${p.period.split(' ')[0]}</td>
      <td>
        <div class="actions">
          <a href="project-detail.html?id=${p.id}" class="btn btn-sm btn-ghost">보기</a>
          ${p.status === 'recruiting' ? `<button onclick="changeProjectStatus(${p.id},'completed')" class="btn btn-sm btn-secondary">완료 처리</button>` : ''}
          ${p.status === 'planning' ? `<button onclick="changeProjectStatus(${p.id},'recruiting')" class="btn btn-sm btn-success">모집 시작</button>` : ''}
        </div>
      </td>
    </tr>`).join('');
}

function changeProjectStatus(id, status) {
  const p = PROJECTS.find(p => p.id === id);
  if (p) {
    p.status = status;
    renderProjectsPanel();
    renderDashboard();
    showToast(`"${p.title}" 상태가 변경되었습니다`, 'success');
  }
}

// ─── Applications Panel ───────────────────────────────────────────────────────
function renderApplicationsPanel() {
  const tbody = document.getElementById('applicationsTableBody');
  if (!tbody) return;

  const allApps = AppStore.getApplications();
  const allDisplay = [...APPLICATIONS, ...allApps];

  if (allDisplay.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:24px">신청 내역이 없습니다</td></tr>`;
    return;
  }

  tbody.innerHTML = allDisplay.map(app => `
    <tr>
      <td class="name">${app.name}</td>
      <td style="color:var(--text-secondary)">${app.projectTitle || getProjectById(app.projectId)?.title || '-'}</td>
      <td>${app.role}</td>
      <td style="color:var(--text-muted);font-size:12px">${app.date || '-'}</td>
      <td><span class="badge badge-${app.status}">${{pending:'검토 중',approved:'승인',rejected:'거절'}[app.status]||app.status}</span></td>
      <td>
        <div class="actions">
          ${app.status === 'pending' ? `
            <button onclick="updateApplication(${app.id},'approved')" class="btn btn-sm btn-success">승인</button>
            <button onclick="updateApplication(${app.id},'rejected')" class="btn btn-sm btn-danger">거절</button>
          ` : `<span style="font-size:12px;color:var(--text-muted)">처리 완료</span>`}
        </div>
      </td>
    </tr>`).join('');
}

function updateApplication(id, status) {
  AppStore.updateStatus(id, status);
  // also update in APPLICATIONS array for demo data
  const idx = APPLICATIONS.findIndex(a => a.id === id);
  if (idx !== -1) APPLICATIONS[idx].status = status;
  renderApplicationsPanel();
  updateBadges();
  showToast(status === 'approved' ? '신청이 승인되었습니다 ✓' : '신청이 거절되었습니다', status === 'approved' ? 'success' : 'error');
}

// ─── Commissions Panel ────────────────────────────────────────────────────────
function renderCommissionsPanel() {
  const tbody = document.getElementById('commissionsTableBody');
  if (!tbody) return;

  const allComm = [...COMMISSIONS, ...CommissionStore.getAll()];

  tbody.innerHTML = allComm.map(c => `
    <tr>
      <td class="name">${c.name}</td>
      <td style="color:var(--text-secondary)">${c.location}</td>
      <td>${c.type}</td>
      <td style="color:var(--text-muted);font-size:12px">${c.date || '-'}</td>
      <td><span class="badge badge-${c.status}">${{pending:'접수',reviewing:'검토중',approved:'승인'}[c.status]||c.status}</span></td>
      <td>
        <div class="actions">
          ${c.status === 'pending' ? `<button onclick="updateCommission(${c.id},'reviewing')" class="btn btn-sm btn-secondary">검토 시작</button>` : ''}
          ${c.status === 'reviewing' ? `<button onclick="updateCommission(${c.id},'approved')" class="btn btn-sm btn-success">승인</button>` : ''}
          ${c.status === 'approved' ? `<span style="font-size:12px;color:var(--success)">✓ 처리 완료</span>` : ''}
        </div>
      </td>
    </tr>`).join('');
}

function updateCommission(id, status) {
  CommissionStore.updateStatus(id, status);
  const idx = COMMISSIONS.findIndex(c => c.id === id);
  if (idx !== -1) COMMISSIONS[idx].status = status;
  renderCommissionsPanel();
  updateBadges();
  showToast('의뢰 상태가 업데이트되었습니다', 'success');
}

// ─── Archive Panel ────────────────────────────────────────────────────────────
function renderArchivePanel() {
  const container = document.getElementById('archiveList');
  if (!container) return;

  const completed = PROJECTS.filter(p => p.status === 'completed');
  container.innerHTML = completed.map(p => `
    <div style="display:flex;align-items:center;gap:16px;padding:16px 20px;border-bottom:1px solid var(--border-light)">
      <div class="project-color-dot" style="background:${makeGradient(p.color)};width:44px;height:44px">${p.title[0]}</div>
      <div style="flex:1">
        <div style="font-weight:700;font-size:14px">${p.title}</div>
        <div style="font-size:12px;color:var(--text-muted)">${p.period} · ${p.participants}명 참여 · ${p.location.address.split(' ').slice(0,3).join(' ')}</div>
      </div>
      <div style="display:flex;gap:8px">
        <a href="project-detail.html?id=${p.id}" class="btn btn-sm btn-ghost">페이지 보기</a>
        <button onclick="showToast('지도 반영이 완료되었습니다 ✓', 'success')" class="btn btn-sm btn-secondary">지도 반영</button>
      </div>
    </div>`).join('');
}

// ─── Register New Project (modal) ─────────────────────────────────────────────
function setupRegisterForm() {
  const form = document.getElementById('registerProjectForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const newProject = {
      id: PROJECTS.length + 1,
      title: form.rTitle.value,
      subtitle: form.rSubtitle.value,
      status: 'recruiting',
      category: form.rCategory.value,
      location: { address: form.rAddress.value, lat: 37.5665, lng: 126.9780 },
      period: `${form.rStart.value} ~ ${form.rEnd.value}`,
      duration: '-',
      participants: 0,
      maxParticipants: parseInt(form.rMaxPart.value) || 10,
      roles: form.rRoles.value.split(',').map(r => r.trim()),
      color: '#7A6350',
      description: form.rDesc.value,
      story: '', client: '-', area: '-', tags: [], participantList: []
    };
    PROJECTS.push(newProject);
    closeModal('registerModal');
    renderProjectsPanel();
    renderDashboard();
    showToast(`"${newProject.title}" 프로젝트가 등록되었습니다 🎉`, 'success');
  });
}

document.addEventListener('DOMContentLoaded', setupRegisterForm);
