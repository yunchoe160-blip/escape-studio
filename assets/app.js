
const GAMES = [
  {
    id: 'lifesize',
    name: '실물 크기',
    file: '실물%20크기.html',
    kind: '3D · OPTICAL PUZZLE',
    desc: '거리와 크기의 착각을 이용해 전시실의 수수께끼를 풀어보세요.',
    tone: 'one',
    key: 'lifesize-1',
    detail: '모형을 멀리 놓으면 현실의 크기로 바뀌는 착시 퍼즐입니다.',
    how: '물체를 집어 위치를 바꾸고 원근감을 관찰하세요.'
  },
  {
    id: 'afterimage',
    name: '잔상 탈출맵',
    file: '잔상%20탈출맵.html',
    kind: '3D · HORROR ESCAPE',
    desc: '눈에 남은 잔상과 공간의 변화를 이용해 탈출하세요.',
    tone: 'two',
    key: 'afterimage-1',
    detail: '붉은 빛과 잔상을 이용해 보이지 않던 길을 찾는 공포 게임입니다.',
    how: '빛과 잔상을 관찰하세요.'
  },
  {
    id: 'as-it-looks',
    name: '보이는 대로',
    file: '보이는%20대로.html',
    kind: '3D · OPTICAL PUZZLE',
    desc: '눈앞에 보이는 크기와 실제 크기 사이의 틈을 발견하세요.',
    tone: 'three',
    key: 'as-it-looks-1',
    detail: '시점과 원근을 바꾸며 공간의 규칙을 찾는 퍼즐입니다.',
    how: '물체의 위치와 시점을 바꿔 보세요.'
  },
  {
    id: 'war-escape',
    name: '전쟁시대에서 탈출',
    file: '전쟁시대에서%20탈출.html',
    kind: 'STRATEGY · WAR',
    desc: '도시를 세우고 병력을 지휘해 승리를 쟁취하세요.',
    tone: 'four',
    key: 'war-escape-save',
    detail: '도시와 자원을 관리하고 군대를 키우는 전략 게임입니다.',
    how: '도시를 발전시키고 병력을 생산하세요.'
  },
  {
    id: 'hero-escape',
    name: '최고용사의 탈출',
    file: '최고용사의%20탈출.html',
    kind: '3D · HORROR ESCAPE',
    desc: '최고용사가 되어 위험한 공간에서 탈출하세요.',
    tone: 'five',
    key: 'hero-escape-save',
    detail: '최고용사가 되어 단서를 찾고 탈출에 도전하세요.',
    how: '주변을 살펴 단서를 찾으세요.'
  },
  {
    id: 'ability-chess',
    name: '능력자 체스',
    file: '능력자%20체스.html',
    kind: 'STRATEGY · ABILITY CHESS',
    desc: '기물마다 특별한 능력이 있는 체스! 상대 킹을 잡아 승리하세요.',
    tone: 'six',
    key: 'ability-chess-save',
    detail: '기물마다 능력이 있는 체스입니다. 상대 킹을 잡으면 이깁니다.',
    how: '기본 이동과 기물 능력을 확인하고 플레이하세요.'
  },
  {
    id: 'nurigyeol',
    name: '누리결',
    file: '누리결.html',
    kind: '3D · SANDBOX ADVENTURE',
    desc: '블록으로 나만의 세계를 만들고 탐험하세요.',
    tone: 'seven',
    key: 'nurigyeol-save',
    detail: '넓은 세계에서 건축하고, 자원을 캐고, 보스와 다른 세계를 탐험하는 샌드박스 게임입니다.',
    how: '나무를 캐서 도구를 만들고, 건축하고, 보물과 보스를 찾아보세요.'
  }
];

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}');
  } catch {
    return {};
  }
}

function progress(g) {
  const s = read(g.key);
  if (s.done) return '게임 완료';
  if (s.cp) return `진행 ${s.cp} 단계`;
  if (s.open) return `진행 ${s.open + 1} / 6`;
  return '아직 시작 전';
}

function saved(g) {
  const s = read(g.key);
  return !!(s.cp || s.open || s.done ||
    Object.keys(s.best || {}).length);
}

function card(g) {
  return `
    <a class="game-card" href="detail.html?game=${g.id}">
      <div class="game-visual ${g.tone}">
        <span class="number">${String(GAMES.indexOf(g) + 1).padStart(2, '0')}</span>
        <span class="card-label">${g.kind}</span>
      </div>
      <div class="card-info">
        <h3>${g.name}</h3>
        <p>${g.desc}</p>
        <div class="card-bottom">
          <span>${progress(g)}</span>
          <span class="arrow">↗</span>
        </div>
      </div>
    </a>
  `;
}

function renderHome() {
  const grid = document.querySelector('#gameGrid');
  if (!grid) return;

  const search = document.querySelector('#gameSearch');
  const chips = [...document.querySelectorAll('[data-filter]')];
  let filter = 'all';

  function update() {
    const q = search ? search.value.trim().toLowerCase() : '';
    const counts = read('escape-studio-launches');

    let items = GAMES.filter(g => {
      const matches = `${g.name} ${g.kind} ${g.desc}`.toLowerCase().includes(q);
      if (filter === 'saved') return saved(g) && matches;
      if (filter === 'new')
        return ['ability-chess', 'nurigyeol'].includes(g.id) && matches;
      return matches;
    });

    if (filter === 'popular') {
      items.sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0));
    }

    grid.innerHTML = items.length
      ? items.map(card).join('')
      : '<div class="empty">검색 결과가 없어요.</div>';
  }

  if (search) search.addEventListener('input', update);

  chips.forEach(c => {
    c.addEventListener('click', () => {
      chips.forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      filter = c.dataset.filter;
      update();
    });
  });

  const box = document.querySelector('#resumeBox');
  const last = GAMES.find(saved);

  if (box) {
    if (last) {
      box.hidden = false;
      box.innerHTML = `
        <div class="resume">
          <div>
            <h3>이어하기: ${last.name}</h3>
            <p>${progress(last)}</p>
          </div>
          <a href="detail.html?game=${last.id}">계속하기 ↗</a>
        </div>`;
    } else {
      box.hidden = true;
    }
  }

  update();
}

function renderDetail() {
  const root = document.querySelector('#detailRoot');
  if (!root) return;

  const id = new URLSearchParams(location.search).get('game');
  const g = GAMES.find(x => x.id === id) || GAMES[0];

  document.title = g.name + ' | 탈출스튜디오';

  root.innerHTML = `
    <div class="wrap detail-hero">
      <a class="back" href="index.html#games">← 전체 게임으로</a>
      <div class="detail-panel ${g.tone}">
        <div class="detail-copy">
          <div class="kicker">${g.kind}</div>
          <h1>${g.name}</h1>
          <p>${g.detail}</p>
          <div class="detail-actions">
            <a href="${g.file}" id="playNow">바로 플레이 ↗</a>
            <a href="index.html#games">다른 게임 보기</a>
          </div>
        </div>
        <div class="detail-art">
          <span class="number">${String(GAMES.indexOf(g) + 1).padStart(2, '0')}</span>
        </div>
      </div>
      <div class="detail-meta">
        <div class="meta-box">
          <span>MY PROGRESS</span>
          <strong>${progress(g)}</strong>
        </div>
        <div class="meta-box">
          <span>PLATFORM</span>
          <strong>PC · MOBILE</strong>
        </div>
        <div class="meta-box">
          <span>PLAY TYPE</span>
          <strong>브라우저 게임</strong>
        </div>
      </div>
      <div class="detail-note">
        <b>플레이 팁</b><br>
        ${g.how}<br><br>
        진행 상황은 각 게임의 저장 기능에 따라 관리됩니다.
      </div>
    </div>
  `;

  document.querySelector('#playNow').addEventListener('click', () => {
    const counts = read('escape-studio-launches');
    counts[g.id] = (counts[g.id] || 0) + 1;
    localStorage.setItem('escape-studio-launches', JSON.stringify(counts));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  renderDetail();
});
