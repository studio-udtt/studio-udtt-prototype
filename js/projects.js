// ─── Projects List Page ───────────────────────────────────────────────────────
let currentStatus = 'all', currentCategory = 'all';

document.addEventListener('DOMContentLoaded', () => {
  renderNav('projects');
  renderProjects();
  setupFilters();
});

function setupFilters() {
  // Status tabs
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentStatus = tab.dataset.status;
      renderProjects();
    });
  });

  // Category select
  const catSelect = document.getElementById('categoryFilter');
  if (catSelect) {
    catSelect.addEventListener('change', () => {
      currentCategory = catSelect.value;
      renderProjects();
    });
  }
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  const countEl = document.getElementById('projectCount');
  if (!grid) return;

  let filtered = PROJECTS;
  if (currentStatus !== 'all') filtered = filtered.filter(p => p.status === currentStatus);
  if (currentCategory !== 'all') filtered = filtered.filter(p => p.category === currentCategory);

  if (countEl) countEl.textContent = `${filtered.length}개의 프로젝트`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-state-icon">🔍</div><p>해당 조건의 프로젝트가 없습니다</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => renderProjectCard(p)).join('');
}

function renderProjectCard(p) {
  const isRecruiting = p.status === 'recruiting';
  const pct = isRecruiting ? Math.round((p.participants / p.maxParticipants) * 100) : 100;

  const progressHTML = isRecruiting ? `
    <div class="recruit-progress">
      <div class="recruit-progress-label">
        <span>참여자 모집</span>
        <span><strong>${p.participants}</strong> / ${p.maxParticipants}명</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>` : '';

  const deadlineHTML = isRecruiting && p.deadline
    ? `<span class="deadline-badge">⏰ ${p.deadline} 마감</span>` : '';

  return `
    <div class="project-card ${p.status}" onclick="location.href='project-detail.html?id=${p.id}'">
      <div class="project-card-thumb" style="background: ${makeGradient(p.color)}">
        <span class="project-card-thumb-letter">${p.title[0]}</span>
        ${deadlineHTML}
      </div>
      <div class="project-card-body">
        <div class="project-card-meta">
          <span class="badge ${getStatusClass(p.status)}">${getStatusLabel(p.status)}</span>
          <span class="project-card-category">${p.category}</span>
        </div>
        <h3 class="project-card-title">${p.title}</h3>
        <p class="project-card-subtitle">${p.subtitle}</p>
        ${progressHTML}
        <div class="project-card-footer">
          <span class="project-card-location">${p.location.address.split(' ').slice(0,3).join(' ')}</span>
          <span style="font-size:12px;color:var(--text-muted)">${p.period.split(' ')[0]}</span>
        </div>
      </div>
    </div>`;
}
