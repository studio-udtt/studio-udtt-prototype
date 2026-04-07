// ─── 더미 프로젝트 데이터 ───────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 1,
    title: "을지로 창고 문화공간 재생",
    subtitle: "50년 된 인쇄소 창고를 복합문화공간으로",
    status: "completed",
    category: "복합문화공간",
    location: { address: "서울시 중구 을지로3가", lat: 37.5664, lng: 126.9918 },
    period: "2024.03 ~ 2024.06",
    duration: "3개월",
    participants: 14,
    maxParticipants: 14,
    roles: ["공간디자이너", "목공", "전기", "홍보기획"],
    color: "#7A6350",
    description: "을지로 인쇄골목에 위치한 50년 된 창고를 청년 예술가들의 작업공간이자 복합문화공간으로 탈바꿈하는 프로젝트입니다. 철거부터 마감까지 모든 과정에 참여자들이 직접 참여했습니다.",
    story: "이 공간은 오랫동안 비어있던 인쇄소 창고였습니다. 우당탕탕은 건물주의 의뢰를 받아, 14명의 참여자들과 함께 이 공간을 3개월에 걸쳐 새롭게 만들었습니다.\n\n철거부터 마감까지 모든 과정에 참여자들이 직접 손을 댔습니다. 낡은 콘크리트 벽을 걷어내고, 새 전기 배선을 깔고, 목재 가벽을 세우는 일을 각 분야의 참여자들이 역할을 나누어 진행했습니다.\n\n현재는 매주 소규모 공연, 전시, 워크숍이 열리는 공간으로 운영되고 있으며, 을지로 일대의 새로운 문화 거점이 되었습니다.",
    client: "개인 건물주",
    area: "약 85㎡",
    tags: ["을지로", "창고재생", "문화공간", "DIT"],
    participantList: [
      { name: "김민준", role: "공간디자이너", review: "실제로 손으로 만들어가는 과정이 너무 값진 경험이었습니다." },
      { name: "이서연", role: "목공", review: "전문가가 아니어도 함께하면 할 수 있다는 것을 배웠어요." },
      { name: "박도현", role: "전기", review: "공간이 변해가는 과정을 눈으로 보는 감동이 있었습니다." }
    ]
  },
  {
    id: 2,
    title: "홍대 골목 공공벽화 프로젝트",
    subtitle: "방치된 골목길을 예술로 채우다",
    status: "completed",
    category: "공공미술",
    location: { address: "서울시 마포구 서교동", lat: 37.5539, lng: 126.9222 },
    period: "2024.01 ~ 2024.02",
    duration: "6주",
    participants: 8,
    maxParticipants: 8,
    roles: ["그래픽디자이너", "벽화작가", "코디네이터"],
    color: "#4A7060",
    description: "홍대 인근 낙후된 골목에 지역 주민과 함께하는 공공벽화 프로젝트를 진행하였습니다. 주민 인터뷰를 통해 수집한 이야기를 시각화했습니다.",
    story: "마포구청의 의뢰로 시작된 이 프로젝트는 지역 주민들의 삶과 이야기를 담아 골목 전체를 캔버스로 삼았습니다.\n\n8명의 참여자가 6주간 주민 인터뷰, 콘셉트 스케치, 채색 과정을 함께했습니다. 골목 120m 구간에 걸쳐 총 7개의 벽화 패널이 완성되었습니다.\n\n이제 이 골목은 동네 사람들의 약속 장소가 되었고, SNS에도 자주 등장하는 마포의 새로운 명소가 되었습니다.",
    client: "마포구청",
    area: "골목 약 120m",
    tags: ["홍대", "공공미술", "벽화", "지역재생"],
    participantList: [
      { name: "최지우", role: "그래픽디자이너", review: "동네 어르신들이 기뻐하시는 모습을 보고 눈물이 날 뻔했습니다." },
      { name: "한승우", role: "벽화작가", review: "이런 방식으로 지역과 연결될 수 있다는 게 신선했어요." }
    ]
  },
  {
    id: 3,
    title: "마포 빈집 공유작업실 전환",
    subtitle: "장기 공실 단독주택을 크리에이터 허브로",
    status: "completed",
    category: "주거·업무공간",
    location: { address: "서울시 마포구 망원동", lat: 37.5556, lng: 126.9031 },
    period: "2023.09 ~ 2023.11",
    duration: "2개월",
    participants: 10,
    maxParticipants: 10,
    roles: ["인테리어디자이너", "목공", "전기", "홍보"],
    color: "#6A5A8A",
    description: "장기 공실이었던 단독주택을 청년 크리에이터들이 함께 쓰는 공유 작업실로 바꾸는 프로젝트입니다. 입주자 모집부터 공간 설계, 시공까지 전 과정을 DIT 방식으로 진행했습니다.",
    story: "집주인의 의뢰로 시작된 이 프로젝트는 낡은 단독주택을 공유 작업 공간으로 전환했습니다.\n\n10명의 참여자들이 2개월에 걸쳐 설계 회의부터 직접 시공까지 모든 과정을 함께했습니다. 전문 시공업체에 맡기지 않고 참여자들이 스스로 배우며 만들어가는 방식을 택했습니다.\n\n현재 5개의 독립 작업 공간과 공용 회의실, 소규모 이벤트 공간으로 운영 중입니다.",
    client: "개인 건물주",
    area: "약 65㎡",
    tags: ["망원동", "빈집재생", "공유작업실", "크리에이터"],
    participantList: [
      { name: "윤하은", role: "인테리어디자이너", review: "설계가 실제 공간이 되는 과정을 직접 경험할 수 있었습니다." },
      { name: "강민호", role: "목공", review: "처음 해보는 목공이었지만 팀이 있어서 해낼 수 있었어요." }
    ]
  },
  {
    id: 4,
    title: "성수동 공장 복합공간 전환",
    subtitle: "폐공장을 창의 커뮤니티 허브로",
    status: "recruiting",
    category: "복합문화공간",
    location: { address: "서울시 성동구 성수동2가", lat: 37.5448, lng: 127.0557 },
    period: "2025.05 ~ 2025.09",
    duration: "5개월",
    participants: 3,
    maxParticipants: 16,
    roles: ["공간디자이너 2명", "목공 4명", "전기 2명", "그래픽디자이너 2명", "기록·홍보 2명", "코디네이터 1명"],
    color: "#7A5545",
    description: "성수동에 위치한 폐공장을 지역 크리에이터와 외부 방문객 모두가 즐길 수 있는 복합공간으로 전환합니다. 전시, 팝업스토어, 커뮤니티 공간이 공존하는 구조를 목표로 합니다.",
    story: "",
    client: "스타트업 기업",
    area: "약 230㎡",
    deadline: "2025.04.25",
    tags: ["성수동", "폐공장재생", "복합공간", "크리에이터"],
    participantList: []
  },
  {
    id: 5,
    title: "망원동 유휴지 커뮤니티 정원",
    subtitle: "비어있는 땅을 함께 가꾸는 마을 정원",
    status: "recruiting",
    category: "도시농업·조경",
    location: { address: "서울시 마포구 망원동", lat: 37.5572, lng: 126.9019 },
    period: "2025.04 ~ 2025.07",
    duration: "4개월",
    participants: 5,
    maxParticipants: 12,
    roles: ["조경디자이너 1명", "목공 2명", "식물전문가 1명", "기록·홍보 2명", "커뮤니티매니저 1명"],
    color: "#4A7A3A",
    description: "망원동 오래된 공터를 지역 주민 누구나 참여할 수 있는 커뮤니티 텃밭 정원으로 바꾸는 프로젝트입니다. 주민 주도의 지속 가능한 운영 모델을 함께 만들어갑니다.",
    story: "",
    client: "마포구 지역사회단체",
    area: "약 150㎡",
    deadline: "2025.04.18",
    tags: ["망원동", "도시농업", "커뮤니티정원", "주민참여"],
    participantList: []
  },
  {
    id: 6,
    title: "익선동 한옥 미디어아트 설치",
    subtitle: "전통 공간에 현대 미디어아트를 입히다",
    status: "planning",
    category: "미디어아트·설치",
    location: { address: "서울시 종로구 익선동", lat: 37.5757, lng: 126.9934 },
    period: "2025.07 ~ 2025.09",
    duration: "3개월",
    participants: 0,
    maxParticipants: 10,
    roles: ["미디어아티스트 2명", "조명디자이너 1명", "기술감독 1명", "한옥전문가 1명"],
    color: "#8A6A3A",
    description: "익선동 전통 한옥 공간에 미디어아트를 설치하여 낮과 밤이 다른 문화 체험 공간을 만드는 프로젝트입니다. 전통과 현대의 경계를 탐구합니다.",
    story: "",
    client: "문화재단",
    area: "한옥 2채",
    deadline: "2025.06.01",
    tags: ["익선동", "한옥", "미디어아트", "문화공간"],
    participantList: []
  }
];

// ─── 더미 의뢰 데이터 ────────────────────────────────────────────────────────
const COMMISSIONS = [
  { id: 1, name: "박성훈", email: "park@example.com", phone: "010-1234-5678", location: "서울시 강남구 역삼동", type: "상업공간", size: "100㎡ 미만", description: "오래된 카페 공간을 멀티복합 공간으로 리모델링하고 싶습니다.", status: "pending", date: "2025.03.28" },
  { id: 2, name: "이현수", email: "lee@example.com", phone: "010-9876-5432", location: "서울시 종로구 창신동", type: "주거공간", size: "100~200㎡", description: "빈 상가 건물 1층을 지역 커뮤니티 공간으로 활용하고 싶습니다.", status: "reviewing", date: "2025.03.15" },
  { id: 3, name: "문지아", email: "moon@example.com", phone: "010-5555-1234", location: "서울시 용산구 해방촌", type: "공공공간", size: "200㎡ 이상", description: "해방촌 골목 유휴공간에 소규모 공연장을 만들고 싶습니다.", status: "approved", date: "2025.02.20" }
];

// ─── 더미 신청자 데이터 ──────────────────────────────────────────────────────
const APPLICATIONS = [
  { id: 1, projectId: 4, userId: "user1", name: "정태양", email: "jung@example.com", phone: "010-2222-3333", role: "공간디자이너", message: "공간 디자인 경력 3년. 폐산업 공간 리모델링에 관심이 많습니다.", status: "approved", date: "2025.03.20" },
  { id: 2, projectId: 4, userId: "user2", name: "김소율", email: "kim@example.com", phone: "010-3333-4444", role: "목공", message: "취미로 목공 2년째 하고 있습니다. 배우면서 기여하고 싶어요.", status: "pending", date: "2025.03.25" },
  { id: 3, projectId: 5, userId: "user3", name: "오민재", email: "oh@example.com", phone: "010-4444-5555", role: "조경디자이너", message: "조경학과 졸업 후 도시 녹지 프로젝트를 찾고 있었습니다.", status: "approved", date: "2025.03.10" }
];

// ─── 헬퍼 함수 ───────────────────────────────────────────────────────────────
function getProjectById(id) {
  return PROJECTS.find(p => p.id === parseInt(id));
}

function getStatusLabel(status) {
  const labels = { completed: "완료", recruiting: "모집 중", planning: "예정" };
  return labels[status] || status;
}

function getStatusClass(status) {
  const classes = { completed: "badge-completed", recruiting: "badge-recruiting", planning: "badge-planning" };
  return classes[status] || "";
}

function getProjectsByStatus(status) {
  if (!status || status === "all") return PROJECTS;
  return PROJECTS.filter(p => p.status === status);
}
