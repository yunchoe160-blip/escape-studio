
const GAMES = [
  {
    id: 'lifesize',
    name: '실물 크기',
    file: '실물%20크기.html',
    kind: '3D · OPTICAL PUZZLE',
    desc: '거리와 크기의 착각을 이용해 전시실의 수수께끼를 풀어보세요.',
    tone: 'one',
    key: 'lifesize-1',
    detail: '모형을 멀리 놓으면 현실의 크기로 바뀌는 착시를 이용해 밤의 전시실을 탐험하는 퍼즐입니다.',
    how: '물체를 집어 위치를 바꾸고 원근감과 크기의 차이를 관찰하세요.'
  },
  {
    id: 'afterimage',
    name: '잔상 탈출맵',
    file: '잔상%20탈출맵.html',
    kind: '3D · HORROR ESCAPE',
    desc: '눈에 남은 잔상과 공간의 변화를 이용해 탈출하세요.',
    tone: 'two',
    key: 'afterimage-1',
    detail: '붉은 빛과 잔상을 이용해 보이지 않던 길을 찾아가는 공포 탈출 게임입니다.',
    how: '빛과 잔상을 관찰하고 공간의 변화를 이용하세요.'
  },
  {
    id: 'as-it-looks',
    name: '보이는 대로',
    file: '보이는%20대로.html',
    kind: '3D · OPTICAL PUZZLE',
    desc: '눈앞에 보이는 크기와 실제 크기 사이의 틈을 발견하세요.',
    tone: 'three',
    key: 'as-it-looks-1',
    detail: '시점과 원근을 바꾸며 공간의 규칙을 찾는 퍼즐 게임입니다.',
    how: '주변을 살펴보고 물체의 위치와 시점을 바꿔 보세요.'
  },
  {
    id: 'war-escape',
    name: '전쟁시대에서 탈출',
    file: '전쟁시대에서%20탈출.html',
    kind: 'STRATEGY · WAR',
    desc: '도시를 세우고 병력을 지휘해 승리를 쟁취하세요.',
    tone: 'four',
    key: 'war-escape-save',
    detail: '도시와 자원을 관리하고 군대를 키우는 전쟁 전략 게임입니다.',
    how: '도시를 발전시키고 병력을 생산해 전선을 넓혀 보세요.'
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

function previewStyles() {
  if (document.querySelector('#game-preview-styles')) return;

  const style = document.createElement('style');
  style.id = 'game-preview-styles';
  style.textContent = `
    .game-visual {
      position: relative !important;
      overflow: hidden !important;
      isolation: isolate;
    }
    .game-visual::before,
    .game-visual::after {
      display: none !important;
    }
    .game-visual .number {
      display: none !important;
    }
    .game-preview {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      pointer-events: none;
      background: #101722;
      z-index: 0;
      transform: scale(.85);
      transform-origin: center;
    }
    .game-visual::after {
      content: "";
      display: block !important;
      position: absolute;
      inset: 0;
      background: linear-gradient(
        0deg,
        rgba(5,8,14,.65),
        transparent 65%
      );
      z-index: 1;
      pointer-events: none;
    }
    .game-visual .card-label {
      position: absolute;
      z-index: 2;
    }
  `;
  document.head.appendChild(style);
}

function card(g) {
  return `
    <a class="game-card" href="detail.html?game=${g.id}">
      <div class="game-visual ${g.tone}">
        <iframe
          class="game-preview"
          src="${g.file}"
          loading="lazy"
          title="${g.name} 미리보기"
          tabindex="-1"
          aria-hidden="true">
        </iframe>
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

    let items = GAMES.filter(g =>
      (filter !== 'saved' || saved(g)) &&
      (`${g.name} ${g.kind} ${g.desc}`)
        .toLowerCase().includes(q)
    );

    if (filter === 'popular') {
      items.sort((a, b) =>
        (counts[b.id] || 0) - (counts[a.id] || 0)
      );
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

  const last = GAMES.find(saved);
  const box = document.querySelector('#resumeBox');

  if (box) {
    if (last) {
      box.hidden = false;
      box.querySelector('[data-resume-title]').textContent = last.name;
      box.querySelector('[data-resume-state]').textContent = progress(last);
      box.querySelector('a').href = 'detail.html?game=' + last.id;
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
          <span class="number">
            ${String(GAMES.indexOf(g) + 1).padStart(2, '0')}
          </span>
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
    const c = read('escape-studio-launches');
    c[g.id] = (c[g.id] || 0) + 1;
    localStorage.setItem(
      'escape-studio-launches',
      JSON.stringify(c)
    );
  });
}

document.addEventListener('DOMContentLoaded', () => {
  previewStyles();
  renderHome();
  renderDetail();
});
