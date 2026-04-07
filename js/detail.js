// ─── Project Detail Page ──────────────────────────────────────────────────────
let currentProject = null;

document.addEventListener('DOMContentLoaded', () => {
  renderNav('projects');
  const params = new URLSearchParams(location.search);
  const id = params.get('id') || 1;
  currentProject = getProjectById(id);

  if (!currentProject) {
    document.getElementById('detailContent').innerHTML =
      `<div class="empty-state"><div class="empty-state-icon">😢</div><p>프로젝트를 찾을 수 없습니다</p></div>`;
    return;
  }

  renderDetail(currentProject);
  setupApply();
});

function renderDetail(p) {
  document.title = `${p.title} - 스튜디오 우당탕탕`;

  // Hero
  const hero = document.getElementById('detailHero');
  hero.style.background = makeGradient(p.color);

  document.getElementById('heroStatus').innerHTML =
    `<span class="badge ${getStatusClass(p.status)}">${getStatusLabel(p.status)}</span>`;
  document.getElementById('heroCategory').textContent = p.category;
  document.getElementById('heroTitle').textContent = p.title;
  document.getElementById('heroSubtitle').textContent = p.subtitle;

  // Info chips
  document.getElementById('infoChips').innerHTML = `
    <div class="info-chip">
      <span class="info-chip-icon">📍</span>
      <div><span class="info-chip-label">위치</span><span class="info-chip-value">${p.location.address}</span></div>
    </div>
    <div class="info-chip">
      <span class="info-chip-icon">📅</span>
      <div><span class="info-chip-label">기간</span><span class="info-chip-value">${p.period}</span></div>
    </div>
    <div class="info-chip">
      <span class="info-chip-icon">📐</span>
      <div><span class="info-chip-label">규모</span><span class="info-chip-value">${p.area}</span></div>
    </div>
    <div class="info-chip">
      <span class="info-chip-icon">🏢</span>
      <div><span class="info-chip-label">의뢰처</span><span class="info-chip-value">${p.client}</span></div>
    </div>`;

  // Gallery
  const galleryColors = [p.color, darken(p.color, 15), darken(p.color, 30)];
  document.getElementById('gallery').innerHTML = galleryColors.map((c, i) => `
    <div class="gallery-item" style="background: ${makeGradient(c)}; display:flex; align-items:center; justify-content:center;">
      <span style="font-size:${i===0?'56px':'40px'}; color:rgba(255,255,255,0.15); font-weight:900">${p.title[0]}</span>
    </div>`).join('');

  // Description
  document.getElementById('projectDesc').textContent = p.description;

  // Story
  if (p.story) {
    document.getElementById('storySection').style.display = 'block';
    document.getElementById('projectStory').textContent = p.story;
  } else {
    document.getElementById('storySection').style.display = 'none';
  }

  // Tags
  document.getElementById('projectTags').innerHTML = (p.tags || []).map(t => `<span class="detail-tag">${t}</span>`).join('');

  // Roles
  document.getElementById('rolesList').innerHTML = p.roles.map(r => `<span class="role-tag">${r}</span>`).join('');

  // Participant reviews
  const reviewSection = document.getElementById('reviewSection');
  if (p.participantList && p.participantList.length > 0) {
    reviewSection.style.display = 'block';
    document.getElementById('reviewList').innerHTML = p.participantList.map(r => `
      <div class="review-item">
        <div class="review-author">
          <div class="review-avatar" style="background:${getAvatarColor(r.name)}">${r.name[0]}</div>
          <div><div class="review-name">${r.name}</div><div class="review-role">${r.role}</div></div>
        </div>
        <div class="review-text">${r.review}</div>
      </div>`).join('');
  } else {
    reviewSection.style.display = 'none';
  }

  // Sidebar
  renderSidebar(p);
}

function renderSidebar(p) {
  const isRecruiting = p.status === 'recruiting';

  document.getElementById('sidebarInfo').innerHTML = `
    <div class="sidebar-info-row"><span class="label">상태</span><span class="value"><span class="badge ${getStatusClass(p.status)}">${getStatusLabel(p.status)}</span></span></div>
    <div class="sidebar-info-row"><span class="label">기간</span><span class="value">${p.duration}</span></div>
    <div class="sidebar-info-row"><span class="label">참여 인원</span><span class="value">${p.participants}${isRecruiting ? ' / ' + p.maxParticipants : ''}명</span></div>
    <div class="sidebar-info-row"><span class="label">의뢰처</span><span class="value">${p.client}</span></div>
    <div class="sidebar-info-row"><span class="label">규모</span><span class="value">${p.area}</span></div>`;

  const ctaBox = document.getElementById('sidebarCta');
  if (isRecruiting) {
    const pct = Math.round((p.participants / p.maxParticipants) * 100);
    const deadline = p.deadline ? `<div class="sidebar-deadline">⏰ 신청 마감: ${p.deadline}</div>` : '';
    ctaBox.innerHTML = `
      <div class="recruit-progress" style="margin-bottom:14px">
        <div class="recruit-progress-label">
          <span>참여자 모집 현황</span>
          <span><strong>${p.participants}</strong> / ${p.maxParticipants}명 (${pct}%)</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
      ${deadline}
      <button id="applyBtn" class="btn btn-primary btn-full btn-lg">참여 신청하기</button>`;

    document.getElementById('applyBtn').addEventListener('click', handleApplyClick);
  } else if (p.status === 'planning') {
    ctaBox.innerHTML = `
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:14px;line-height:1.6">
        이 프로젝트는 곧 모집을 시작합니다.<br>관심 있으시면 아래 버튼을 눌러 알림을 받아보세요.
      </p>
      <button onclick="showToast('관심 프로젝트로 등록되었습니다 ✓', 'success')" class="btn btn-secondary btn-full">관심 등록</button>`;
  } else {
    ctaBox.innerHTML = `
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:14px;line-height:1.6">
        완료된 프로젝트입니다.<br>새로운 프로젝트 참여를 원하시면 모집 목록을 확인해보세요.
      </p>
      <a href="projects.html?status=recruiting" class="btn btn-secondary btn-full">모집 중 프로젝트 보기</a>`;
  }
}

function handleApplyClick() {
  const user = Auth.getUser();
  if (!user) {
    showToast('로그인 후 신청할 수 있습니다', 'error');
    setTimeout(() => location.href = 'login.html', 1000);
    return;
  }
  if (AppStore.hasApplied(currentProject.id, user.id)) {
    showToast('이미 신청한 프로젝트입니다', 'error');
    return;
  }
  document.getElementById('applyProjectTitle').textContent = currentProject.title;
  openModal('applyModal');
}

function setupApply() {
  const form = document.getElementById('applyForm');
  if (!form) return;

  // Populate role options
  const roleSelect = document.getElementById('applyRole');
  if (roleSelect && currentProject) {
    const baseRoles = currentProject.roles.map(r => r.replace(/\s*\d+명$/, ''));
    roleSelect.innerHTML = `<option value="">역할 선택</option>` +
      baseRoles.map(r => `<option value="${r}">${r}</option>`).join('');
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const user = Auth.getUser();
    if (!user) return;

    const app = {
      projectId: currentProject.id,
      projectTitle: currentProject.title,
      userId: user.id,
      name: user.name,
      email: user.email,
      phone: form.applyPhone.value,
      role: form.applyRole.value,
      message: form.applyMessage.value,
      status: 'pending'
    };

    AppStore.addApplication(app);
    closeModal('applyModal');
    showToast('참여 신청이 완료되었습니다! 🎉', 'success');

    // Update button
    const btn = document.getElementById('applyBtn');
    if (btn) {
      btn.textContent = '신청 완료 ✓';
      btn.disabled = true;
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-secondary');
    }
  });
}
