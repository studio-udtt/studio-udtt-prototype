// ─── Map Page ─────────────────────────────────────────────────────────────────
let map, markers = [], activeFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
  renderNav('map');
  initMap();
  renderPanelList(PROJECTS);
  setupFilters();
});

function initMap() {
  map = L.map('map', {
    center: [37.5560, 126.9769],
    zoom: 12,
    zoomControl: false
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 18
  }).addTo(map);

  L.control.zoom({ position: 'topright' }).addTo(map);

  PROJECTS.forEach(project => addMarker(project));
}

function addMarker(project) {
  const icon = L.divIcon({
    className: 'custom-marker',
    html: `<div class="marker-dot ${project.status}" title="${project.title}"></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });

  const marker = L.marker([project.location.lat, project.location.lng], { icon }).addTo(map);

  const popupContent = `
    <div class="map-popup">
      <div class="map-popup-color" style="background: ${makeGradient(project.color)}">
        <span class="badge ${getStatusClass(project.status)}">${getStatusLabel(project.status)}</span>
      </div>
      <h4>${project.title}</h4>
      <p>${project.location.address}</p>
      <a href="project-detail.html?id=${project.id}" class="btn btn-primary btn-sm btn-full">자세히 보기</a>
    </div>`;

  marker.bindPopup(popupContent, { maxWidth: 240, minWidth: 220 });
  marker.on('click', () => {
    highlightPanelItem(project.id);
  });

  markers.push({ id: project.id, marker, project });
}

function renderPanelList(projects) {
  const list = document.getElementById('panelList');
  const count = document.getElementById('panelCount');
  if (!list) return;

  count.textContent = `${projects.length}개`;

  if (projects.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🗺️</div><p>해당 조건의 프로젝트가 없습니다</p></div>`;
    return;
  }

  list.innerHTML = projects.map(p => `
    <div class="map-panel-item" id="panel-${p.id}" onclick="focusProject(${p.id})">
      <div class="map-item-color" style="background: ${makeGradient(p.color)}">${p.title[0]}</div>
      <div class="map-item-info">
        <h4>${p.title}</h4>
        <p>${p.location.address}</p>
        <span class="badge ${getStatusClass(p.status)}">${getStatusLabel(p.status)}</span>
      </div>
    </div>`).join('');
}

function focusProject(id) {
  const entry = markers.find(m => m.id === id);
  if (!entry) return;
  map.flyTo([entry.project.location.lat, entry.project.location.lng], 15, { duration: 0.8 });
  setTimeout(() => entry.marker.openPopup(), 800);
  highlightPanelItem(id);
}

function highlightPanelItem(id) {
  document.querySelectorAll('.map-panel-item').forEach(el => el.classList.remove('active'));
  const el = document.getElementById(`panel-${id}`);
  if (el) { el.classList.add('active'); el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
}

function setupFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilter();
    });
  });
}

function applyFilter() {
  const filtered = activeFilter === 'all' ? PROJECTS : PROJECTS.filter(p => p.status === activeFilter);

  markers.forEach(({ id, marker }) => {
    const show = filtered.some(p => p.id === id);
    if (show) { if (!map.hasLayer(marker)) map.addLayer(marker); }
    else       { if (map.hasLayer(marker))  map.removeLayer(marker); }
  });

  renderPanelList(filtered);
}
