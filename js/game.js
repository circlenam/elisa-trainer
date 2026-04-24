// ══ ELISA 트레이너 게임 로직 ══

let currentMode = 'practice';
let currentStep = 0;
let score = 0;
let wrongCount = 0;
let hintUsed = 0;
let hintLeft = Infinity;
let timerInterval = null;
let timeLeft = 1200; // 20분
let startTime = null;
let answered = false;

// ─── 화면 전환 ───
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
}
function showGuide()      { showScreen('guide'); }
function showModeSelect() { showScreen('mode'); }
function goHome()         { stopTimer(); showScreen('home'); updateHomeStats(); }

function confirmHome() {
  if (confirm('홈으로 돌아가면 현재 진행이 초기화됩니다. 계속할까요?')) goHome();
}

// ─── 홈 통계 업데이트 ───
function updateHomeStats() {
  const best = localStorage.getItem('elisa_best') || 0;
  const cnt  = localStorage.getItem('elisa_cnt')  || 0;
  document.getElementById('highScore').textContent = best;
  document.getElementById('playCount').textContent = cnt;
}
updateHomeStats();

// ─── 게임 시작 ───
function startGame(mode) {
  currentMode  = mode;
  currentStep  = 0;
  score        = 0;
  wrongCount   = 0;
  hintUsed     = 0;
  answered     = false;
  startTime    = Date.now();

  // 카운터 저장
  const cnt = parseInt(localStorage.getItem('elisa_cnt') || 0) + 1;
  localStorage.setItem('elisa_cnt', cnt);
  updateHomeStats();

  // HUD 설정
  const modeLabels = { practice:'연습', exam:'시험', free:'자유탐색' };
  const modeColors = { practice:'var(--green)', exam:'var(--red)', free:'var(--blue)' };
  const badge = document.getElementById('hudMode');
  badge.textContent = modeLabels[mode];
  badge.style.background = modeColors[mode] + '22';
  badge.style.color = modeColors[mode];

  // 힌트 설정
  hintLeft = (mode === 'exam') ? 3 : Infinity;
  updateHintBtn();

  // 타이머
  stopTimer();
  if (mode === 'exam') {
    timeLeft = 1200;
    startTimer();
  } else {
    document.getElementById('hudTimer').textContent = mode === 'free' ? '∞' : '∞';
  }

  showScreen('game');

  if (mode === 'free') {
    renderFreeMode();
  } else {
    renderStep();
  }
}

// ─── 타이머 ───
function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    const m = Math.floor(timeLeft / 60).toString().padStart(2,'0');
    const s = (timeLeft % 60).toString().padStart(2,'0');
    const el = document.getElementById('hudTimer');
    el.textContent = `${m}:${s}`;
    el.classList.toggle('urgent', timeLeft < 60);
    if (timeLeft <= 0) { stopTimer(); endGame(); }
  }, 1000);
}
function stopTimer() { clearInterval(timerInterval); timerInterval = null; }

// ─── 힌트 버튼 업데이트 ───
function updateHintBtn() {
  const cnt = document.getElementById('hintCount');
  cnt.textContent = hintLeft === Infinity ? '∞' : hintLeft;
  document.getElementById('hintBtn').disabled = (hintLeft === 0);
}

// ─── 점수 업데이트 ───
function addScore(pts) {
  score += pts;
  if (score < 0) score = 0;
  document.getElementById('hudScore').textContent = score;
}

// ─── 단계 렌더링 ───
function renderStep() {
  if (currentStep >= STEPS.length) { endGame(); return; }
  answered = false;

  const step = STEPS[currentStep];
  const total = STEPS.length;

  // HUD 업데이트
  document.getElementById('hudStep').textContent = `단계 ${currentStep + 1} / ${total}`;
  document.getElementById('progressBar').style.width = `${((currentStep) / total) * 100}%`;

  // 정보 패널
  document.getElementById('stepPhase').textContent  = step.phase;
  document.getElementById('stepName').textContent   = step.name;
  document.getElementById('actionText').textContent = step.action;
  document.getElementById('reasonText').textContent = step.reason;

  const warnEl = document.getElementById('stepWarning');
  if (step.warning) {
    document.getElementById('warningText').textContent = step.warning;
    warnEl.classList.remove('hidden');
  } else {
    warnEl.classList.add('hidden');
  }

  // 참조 패널
  document.getElementById('refContent').innerHTML = step.ref
    ? step.ref.replace(/\n/g,'<br>').replace(/•/g,'<span style="color:var(--teal)">•</span>')
    : '';

  // 퀴즈 렌더링
  renderQuiz(step);

  // 실험대 비주얼
  renderLabVisual(step);

  // 연습 모드: 힌트 자동 하이라이트
  if (currentMode === 'practice') {
    highlightCorrectOption(step);
  }
}

// ─── 퀴즈 렌더링 ───
function renderQuiz(step) {
  const q = step.quiz;
  const qArea = document.getElementById('quizArea');

  document.getElementById('quizQuestion').textContent = q.question;

  const opts = document.getElementById('quizOptions');
  opts.innerHTML = '';
  const keys = ['A','B','C','D'];

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.innerHTML = `<span class="opt-key">${keys[i]}</span>${opt}`;
    btn.onclick = () => handleAnswer(i, step);
    opts.appendChild(btn);
  });
}

// ─── 답변 처리 ───
function handleAnswer(selected, step) {
  if (answered) return;
  answered = true;

  const opts = document.querySelectorAll('.quiz-opt');
  const correct = step.quiz.answer;

  opts[correct].classList.add('correct');
  opts[correct].querySelector('.opt-key').textContent = '✓';

  if (selected === correct) {
    // 정답
    const pts = currentMode === 'exam' ? 50 : 30;
    addScore(pts);
    opts[selected].classList.add('correct');
    setTimeout(() => nextStep(), 1200);
  } else {
    // 오답
    wrongCount++;
    const penalty = currentMode === 'exam' ? -20 : 0;
    addScore(penalty);
    opts[selected].classList.add('wrong');
    opts[selected].querySelector('.opt-key').textContent = '✗';

    document.getElementById('wrongMsg').textContent = step.quiz.explanation;
    document.getElementById('wrongPopup').classList.add('show');
  }
}

function closeWrong() {
  document.getElementById('wrongPopup').classList.remove('show');
  answered = false;
  // 오답 후 퀴즈 옵션 초기화
  document.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.classList.remove('correct','wrong');
    const key = btn.querySelector('.opt-key');
    const keys = ['A','B','C','D'];
    const idx = Array.from(btn.parentNode.children).indexOf(btn);
    key.textContent = keys[idx];
  });
}

function nextStep() {
  currentStep++;
  if (currentStep >= STEPS.length) endGame();
  else renderStep();
}

// ─── 힌트 ───
function showHint() {
  if (hintLeft === 0) return;
  if (hintLeft !== Infinity) { hintLeft--; hintUsed++; }
  updateHintBtn();
  const step = STEPS[currentStep];
  document.getElementById('hintText').textContent = step.quiz.explanation;
  document.getElementById('hintPopup').classList.add('show');
}
function closeHint() { document.getElementById('hintPopup').classList.remove('show'); }

// ─── 연습 모드 하이라이트 ───
function highlightCorrectOption(step) {
  setTimeout(() => {
    if (!answered) {
      const opts = document.querySelectorAll('.quiz-opt');
      const correct = step.quiz.answer;
      if (opts[correct]) {
        opts[correct].style.borderColor = 'rgba(34,197,94,0.4)';
        opts[correct].style.background  = 'rgba(34,197,94,0.04)';
      }
    }
  }, 500);
}

// ─── 실험대 비주얼 렌더링 ───
function renderLabVisual(step) {
  const el = document.getElementById('labVisual');

  switch(step.visual) {
    case 'theory':       el.innerHTML = renderTheory();        break;
    case 'elisa-types':  el.innerHTML = renderElisaTypes();    break;
    case 'protocol-flow':el.innerHTML = renderProtocolFlow();  break;
    case 'precautions':  el.innerHTML = renderPrecautions();   break;
    case 'pipette-select':el.innerHTML = renderPipettes();     break;
    case 'reagent-prep': el.innerHTML = renderReagents(step);  break;
    case 'plate-96':     el.innerHTML = renderPlate96('empty');break;
    case 'plate-loading':el.innerHTML = renderPlate96('loading');break;
    case 'serial-dilution':el.innerHTML = renderPlate96('serial');break;
    case 'plate-incubate':el.innerHTML = renderPlate96('coat'); break;
    case 'wash':         el.innerHTML = renderWash();          break;
    case 'antibody-binding':el.innerHTML = renderAntibody(step);break;
    case 'substrate':    el.innerHTML = renderSubstrate(step); break;
    case 'software':     el.innerHTML = renderSoftware(step);  break;
    case 'finish':       el.innerHTML = renderFinish();        break;
    default:             el.innerHTML = '<div style="padding:20px;color:var(--text-muted);text-align:center">실험 진행 중...</div>';
  }
}

function renderTheory() {
  return `<div class="lab-card">
    <div class="lab-card-title">🔬 ELISA 원리</div>
    <svg viewBox="0 0 320 200" style="width:100%;font-family:sans-serif">
      <!-- 플레이트 -->
      <rect x="20" y="130" width="280" height="50" rx="6" fill="#1e3a1e" stroke="#22c55e" stroke-width="1.5"/>
      <!-- 항원 -->
      <circle cx="80" cy="130" r="12" fill="#3b82f6" opacity="0.8"/>
      <circle cx="140" cy="130" r="12" fill="#3b82f6" opacity="0.8"/>
      <circle cx="200" cy="130" r="12" fill="#3b82f6" opacity="0.8"/>
      <circle cx="260" cy="130" r="12" fill="#3b82f6" opacity="0.8"/>
      <!-- 항체 -->
      <text x="80" y="100" text-anchor="middle" fill="#86efac" font-size="10">Y</text>
      <text x="140" y="100" text-anchor="middle" fill="#86efac" font-size="10">Y</text>
      <text x="200" y="100" text-anchor="middle" fill="#86efac" font-size="10">Y</text>
      <!-- 연결선 -->
      <line x1="80" y1="105" x2="80" y2="118" stroke="#22c55e" stroke-width="1.5"/>
      <line x1="140" y1="105" x2="140" y2="118" stroke="#22c55e" stroke-width="1.5"/>
      <line x1="200" y1="105" x2="200" y2="118" stroke="#22c55e" stroke-width="1.5"/>
      <!-- 효소 -->
      <rect x="68" y="78" width="14" height="8" rx="2" fill="#f59e0b"/>
      <rect x="128" y="78" width="14" height="8" rx="2" fill="#f59e0b"/>
      <!-- 라벨 -->
      <text x="55" y="170" fill="#94a3b8" font-size="9">플레이트</text>
      <text x="60" y="145" fill="#93c5fd" font-size="9">항원(Ag)</text>
      <text x="60" y="95" fill="#86efac" font-size="9">항체(Ab)</text>
      <text x="62" y="75" fill="#fcd34d" font-size="9">효소(HRP)</text>
      <text x="160" y="20" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="bold">항원-항체-효소 결합 원리</text>
    </svg>
  </div>
  <div class="lab-card">
    <div class="lab-card-title">💡 핵심 개념</div>
    <div style="font-size:12px;color:#94a3b8;line-height:1.9">
      <div>🔵 <b style="color:#93c5fd">항원(Antigen)</b>: 항체와 결합하는 단백질</div>
      <div>🟢 <b style="color:#86efac">항체(Antibody)</b>: 항원과 결합하는 면역 단백질</div>
      <div>🟡 <b style="color:#fcd34d">효소(HRP)</b>: TMB 기질과 반응하여 색 발현</div>
      <div>📏 <b style="color:#c4b5fd">OD값</b>: 흡광도 = 농도에 비례</div>
    </div>
  </div>`;
}

function renderElisaTypes() {
  const types = [
    { name:'Direct', ab:'항체 1종', color:'#22c55e', use:'항원 농도 분석' },
    { name:'Indirect', ab:'항체 2종', color:'#3b82f6', use:'항원·항체 농도', badge:'이번 실습' },
    { name:'Sandwich', ab:'항체쌍 2종', color:'#f59e0b', use:'복잡 샘플 분석', badge:'가장 일반적' },
    { name:'Competitive', ab:'경쟁 반응', color:'#ef4444', use:'소분자 측정' },
  ];
  return types.map(t => `
    <div class="lab-card" style="border-color:${t.color}33;${t.badge?'border-color:'+t.color+';':''}" >
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
        <span style="font-size:13px;font-weight:700;color:${t.color}">${t.name} ELISA</span>
        ${t.badge?`<span style="font-size:10px;background:${t.color}22;color:${t.color};padding:2px 8px;border-radius:100px;font-weight:600">${t.badge}</span>`:''}
      </div>
      <div style="font-size:11px;color:#94a3b8">${t.ab} · ${t.use}</div>
    </div>`).join('');
}

function renderProtocolFlow() {
  const steps = ['①코팅','②블로킹','③1차Ab','④세척','⑤2차Ab','⑥세척','⑦기질','⑧측정'];
  const colors = ['#22c55e','#3b82f6','#f59e0b','#64748b','#a855f7','#64748b','#ef4444','#14b8a6'];
  return `<div class="lab-card">
    <div class="lab-card-title">📋 Indirect ELISA 수행 순서</div>
    <div style="display:flex;flex-direction:column;gap:6px">
      ${steps.map((s,i)=>`
        <div style="display:flex;align-items:center;gap:8px;padding:6px 10px;background:rgba(255,255,255,0.03);border-radius:6px;border-left:3px solid ${colors[i]}">
          <span style="color:${colors[i]};font-weight:700;font-size:13px">${s}</span>
        </div>`).join('')}
    </div>
  </div>`;
}

function renderPrecautions() {
  const items = [
    ['🌡','시약 warm up','냉장 시약 제외, 실험 전 준비'],
    ['🏷','라벨링','튜브 뚜껑+옆면에 시약 이름 표기'],
    ['⏱','Incubation','±5분 이내 준수'],
    ['🫧','버블 주의','발생 시 정량 정확도 저하'],
    ['🧤','피펫팅','팁이 웰 바닥 닿지 않도록'],
    ['🚫','쌓지 말것','플레이트 겹쳐 놓기 금지'],
  ];
  return `<div class="lab-card">
    <div class="lab-card-title">⚠️ 실험 전 주의사항</div>
    <div style="display:flex;flex-direction:column;gap:7px">
      ${items.map(([icon,title,desc])=>`
        <div style="display:flex;align-items:flex-start;gap:10px;font-size:12px">
          <span style="font-size:16px;flex-shrink:0">${icon}</span>
          <div><b style="color:#f1f5f9">${title}</b><br><span style="color:#94a3b8">${desc}</span></div>
        </div>`).join('')}
    </div>
  </div>`;
}

function renderPipettes() {
  const pipes = [
    { icon:'🔵', name:'파란색', range:'200~1000 μL', vol:'1000 μL', color:'#3b82f6' },
    { icon:'🟡', name:'노란색', range:'20~200 μL',  vol:'200 μL',  color:'#f59e0b' },
    { icon:'⚪', name:'회색',   range:'0.5~10 μL',  vol:'10 μL',   color:'#94a3b8' },
    { icon:'🔵', name:'멀티피펫', range:'다채널 200 μL', vol:'200 μL', color:'#6366f1' },
  ];
  return `<div class="lab-card">
    <div class="lab-card-title">🔬 마이크로피펫 종류</div>
    <div class="pipette-area">
      ${pipes.map(p=>`
        <div class="pipette-item">
          <span class="pipette-icon">${p.icon}</span>
          <span class="pipette-name">${p.name}</span>
          <span class="pipette-range" style="color:${p.color}">${p.range}</span>
        </div>`).join('')}
    </div>
  </div>
  <div class="lab-card">
    <div class="lab-card-title">📏 피펫팅 주의사항</div>
    <div style="font-size:12px;color:#94a3b8;line-height:1.9">
      <div>• 팁이 웰 바닥에 닿지 않게</div>
      <div>• 천천히 눌러 흡입/배출</div>
      <div>• 버블 발생 주의</div>
      <div>• 점성 시료: 2step 배출</div>
    </div>
  </div>`;
}

function renderReagents(step) {
  const recipes = [
    { name:'1x PBS', vol:'1,500 μL', recipe:'DW 1,350 + 10x PBS 150', color:'#3b82f6' },
    { name:'Wash buffer', vol:'40 mL', recipe:'DW 35,800 + 10xPBS 4,000 + Tween20 200', color:'#14b8a6' },
    { name:'1x Antigen', vol:'250 μL', recipe:'1x PBS 245 + 50x Ag 5', color:'#22c55e' },
    { name:'1x 1st Ab', vol:'1,250 μL', recipe:'Wash buffer 1,225 + 50x Ab 25', color:'#f59e0b' },
    { name:'1x 2nd Ab', vol:'1,250 μL', recipe:'Wash buffer 1,225 + 50x Ab 25', color:'#a855f7' },
  ];
  return `<div class="lab-card">
    <div class="lab-card-title">⚗️ 시약 제조 레시피</div>
    <div style="display:flex;flex-direction:column;gap:8px">
      ${recipes.map(r=>`
        <div style="border-left:3px solid ${r.color};padding:6px 10px;background:rgba(255,255,255,0.03);border-radius:0 6px 6px 0">
          <div style="font-size:12px;font-weight:600;color:${r.color};margin-bottom:2px">${r.name} (${r.vol})</div>
          <div style="font-size:11px;color:#94a3b8">${r.recipe} (μL)</div>
        </div>`).join('')}
    </div>
  </div>`;
}

function renderPlate96(mode) {
  const cols = 12;
  const concentrations = [1000,500,250,125,62.5,31.25,15.6,7.8,3.9,1.95,0.98,'B'];
  let wells = '';
  for (let c = 0; c < cols; c++) {
    let color = '#1e3a1e';
    let label = '';
    if (mode === 'loading' && c === 0) { color = '#1e40af'; label = '1000'; }
    if (mode === 'serial') {
      const opacity = 1 - (c * 0.08);
      color = c === 11 ? '#1e293b' : `rgba(59,130,246,${opacity})`;
      label = String(concentrations[c]);
    }
    if (mode === 'coat') {
      const opacity = 1 - (c * 0.08);
      color = c === 11 ? '#1e293b' : `rgba(34,197,94,${opacity})`;
    }
    wells += `<div style="width:22px;height:22px;border-radius:50%;border:1.5px solid #334155;background:${color};
      display:flex;align-items:center;justify-content:center;font-size:7px;color:#fff;font-weight:600">${label && mode==='serial'?label.substring(0,4):c+1}</div>`;
  }
  return `<div class="lab-card">
    <div class="lab-card-title">🧫 96-Well Plate</div>
    <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:4px;padding:8px 4px">
      ${wells}
    </div>
    <div style="font-size:11px;color:#94a3b8;text-align:center;margin-top:8px">
      ${mode==='serial'?'Serial Dilution: Well 1(1000 ng/mL) → Well 12(Blank)':
        mode==='loading'?'Well 1에 항원(1000 ng/mL) 100 μL 로딩':
        mode==='coat'?'항원 코팅 완료 (농도 그라데이션)':
        'Well 2~12에 1x PBS 50 μL 준비'}
    </div>
  </div>`;
}

function renderWash() {
  return `<div class="lab-card">
    <div class="lab-card-title">🚿 세척(Wash) 과정</div>
    <div style="display:flex;flex-direction:column;gap:8px">
      ${['① 웰 입구를 아래로 향하게 하여 용액 제거','② 종이타월에 가볍게 두드려 잔여 제거','③ Wash buffer 200 μL 각 웰에 분주','④ 즉시 제거 (대기 시간 없음)','⑤ 횟수만큼 반복'].map(s=>`
        <div style="font-size:12px;color:#94a3b8;padding:6px 10px;background:rgba(20,184,166,0.05);border-left:2px solid #14b8a6;border-radius:0 6px 6px 0">${s}</div>`).join('')}
    </div>
  </div>
  <div class="lab-card">
    <div class="lab-card-title">📊 세척 횟수 비교</div>
    <div style="display:flex;flex-direction:column;gap:6px">
      <div style="display:flex;justify-content:space-between;font-size:12px;padding:5px 8px;background:rgba(255,255,255,0.03);border-radius:6px">
        <span style="color:#94a3b8">항원 코팅 후</span><span style="color:#22c55e;font-weight:700">2회</span></div>
      <div style="display:flex;justify-content:space-between;font-size:12px;padding:5px 8px;background:rgba(255,255,255,0.03);border-radius:6px">
        <span style="color:#94a3b8">1차 항체 후</span><span style="color:#22c55e;font-weight:700">2회</span></div>
      <div style="display:flex;justify-content:space-between;font-size:12px;padding:5px 8px;background:rgba(59,130,246,0.1);border-radius:6px;border:1px solid #3b82f6">
        <span style="color:#93c5fd">2차 항체 후 ⭐</span><span style="color:#60a5fa;font-weight:700">3회</span></div>
    </div>
  </div>`;
}

function renderAntibody(step) {
  const is1st = step.id === 14 || step.id === 15;
  return `<div class="lab-card">
    <div class="lab-card-title">${is1st?'🟡 1차 항체(Primary Ab)':'🟣 2차 항체(Secondary Ab)'} 결합</div>
    <svg viewBox="0 0 280 160" style="width:100%">
      <!-- 플레이트 -->
      <rect x="10" y="120" width="260" height="30" rx="4" fill="#1e3a1e" stroke="#22c55e" stroke-width="1"/>
      <!-- 항원 -->
      ${[60,120,180,240].map(x=>`<circle cx="${x}" cy="120" r="10" fill="#3b82f6" opacity="0.9"/>`).join('')}
      <!-- 1차 항체 -->
      ${[60,120,180,240].map(x=>`<text x="${x}" y="95" text-anchor="middle" fill="#fcd34d" font-size="14" font-weight="bold">Y</text>`).join('')}
      ${[60,120,180].map(x=>`<line x1="${x}" y1="100" x2="${x}" y2="110" stroke="#f59e0b" stroke-width="1.5"/>`).join('')}
      <!-- 2차 항체 (2차 Ab 단계) -->
      ${!is1st?[60,120].map(x=>`<text x="${x}" y="68" text-anchor="middle" fill="#a855f7" font-size="11" font-weight="bold">Y</text><line x1="${x}" y1="72" x2="${x}" y2="82" stroke="#a855f7" stroke-width="1.5"/><rect x="${x-10}" y="56" width="18" height="8" rx="2" fill="#f59e0b"/>`).join(''):''}
      <text x="140" y="18" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="bold">${is1st?'1차 항체 결합':'2차 항체(+HRP) 결합'}</text>
    </svg>
    <div style="font-size:12px;color:#94a3b8;line-height:1.8;margin-top:8px">
      ${is1st?'• 50 μL / 웰, 5분 대기<br>• 최고 OD: 1.5~1.7 목표':'• 50 μL / 웰, 5분 대기<br>• HRP 효소 부착 → TMB와 반응'}
    </div>
  </div>`;
}

function renderSubstrate(step) {
  const isStop = step.id === 19;
  return `<div class="lab-card">
    <div class="lab-card-title">${isStop?'🛑 Stop Solution 처리':'🧪 TMB 기질 반응'}</div>
    <div style="display:flex;gap:12px;align-items:center;margin:10px 0">
      <div style="flex:1;text-align:center">
        <div style="width:50px;height:50px;border-radius:50%;background:${isStop?'#fef08a':'#bfdbfe'};margin:0 auto 6px;border:2px solid ${isStop?'#ca8a04':'#3b82f6'}"></div>
        <div style="font-size:11px;color:#94a3b8">${isStop?'황색 (450nm)':'청색 (655nm)'}</div>
      </div>
      <div style="font-size:20px;color:#94a3b8">→</div>
      <div style="flex:1;font-size:12px;color:#94a3b8;line-height:1.8">
        ${isStop?'<b style="color:#fbbf24">H₂SO₄</b> 50 μL<br>반응 정지<br>청색 → 황색':'<b style="color:#60a5fa">TMB</b> 50 μL<br>호일 차광 5분<br>HRP→ 청색'}
      </div>
    </div>
    <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:10px;font-size:12px;color:#94a3b8;line-height:1.8">
      <b style="color:#f1f5f9">측정 파장:</b><br>
      • Stop solution 사용: <b style="color:#fbbf24">450 nm</b><br>
      • Stop solution 미사용: <b style="color:#60a5fa">655 nm</b>
    </div>
  </div>`;
}

function renderSoftware(step) {
  const menus = ['File','New session','Plate layout','Protocol','Result','Export'];
  return `<div class="lab-card" style="padding:10px">
    <div class="software-screen">
      <div class="sw-titlebar">
        <div class="sw-dot" style="background:#ef4444"></div>
        <div class="sw-dot" style="background:#f59e0b"></div>
        <div class="sw-dot" style="background:#22c55e"></div>
        <span class="sw-title">SkanIt Software — ELISA Reader</span>
      </div>
      <div class="sw-menu">
        ${menus.map((m,i)=>`<div class="sw-menu-item ${step.id>=20&&i===1?'active':step.id>=21&&i===2?'active':step.id>=22&&i===4?'active':''}">${m}</div>`).join('')}
      </div>
      <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:6px;padding:10px;font-size:11px;color:#94a3b8;line-height:1.9">
        ${step.id===20?'① New session 클릭<br>② PC-Reader 케이블 확인':''}
        ${step.id===21?'③ Plate layout 설정<br>④ Well 1~11: Standard<br>⑤ Well 12: Blank<br>⑥ 농도값 입력 (1000~1 ng/mL)':''}
        ${step.id===22?'⑦ 파장: Stop solution → <b style="color:#fbbf24">450 nm</b><br>⑧ Fit type: <b style="color:#22c55e">4PL</b><br>⑨ R² = 0.99~1.0':''}
        ${step.id===23?'⑩ 플레이트 삽입<br>⑪ Start 클릭<br>⑫ Export to Excel':''}
      </div>
      <!-- 4PL 커브 미니 -->
      ${step.id>=22?`<svg viewBox="0 0 200 80" style="width:100%;margin-top:8px">
        <path d="M10,65 Q40,60 70,40 Q100,20 130,15 Q160,12 190,12" fill="none" stroke="#22c55e" stroke-width="2"/>
        <line x1="10" y1="10" x2="10" y2="70" stroke="#334155" stroke-width="1"/>
        <line x1="10" y1="70" x2="190" y2="70" stroke="#334155" stroke-width="1"/>
        <text x="100" y="78" text-anchor="middle" fill="#64748b" font-size="8">농도 (ng/mL)</text>
        <text x="5" y="40" fill="#64748b" font-size="8" transform="rotate(-90,5,40)">OD</text>
        <text x="100" y="8" text-anchor="middle" fill="#86efac" font-size="9">4PL Standard Curve</text>
      </svg>`:''}
    </div>
  </div>`;
}

function renderFinish() {
  return `<div class="lab-card" style="text-align:center;padding:24px">
    <div style="font-size:48px;margin-bottom:12px">🎉</div>
    <div style="font-size:16px;font-weight:700;color:#22c55e;margin-bottom:8px">실험 완료!</div>
    <div style="font-size:13px;color:#94a3b8;line-height:1.8">
      마무리 체크리스트<br>
      ✅ 결과 데이터 저장<br>
      ✅ CV &lt; 10%, R² = 0.99~1.0 확인<br>
      ✅ 플레이트 DW 세척 후 건조 보관<br>
      ✅ 시약 냉장 보관
    </div>
  </div>`;
}

// ─── 자유탐색 모드 ───
function renderFreeMode() {
  document.getElementById('labVisual').innerHTML = `
    <div class="free-panel" id="freePanel">
      ${FREE_SECTIONS.map((sec, i) => `
        <div class="free-section" id="fsec${i}">
          <div class="free-section-head" onclick="toggleFreeSection(${i})">
            <span>${sec.title}
              ${sec.tags.map((t,j)=>`<span class="free-tag ${t}">${sec.tagLabels[j]}</span>`).join('')}
            </span>
            <span class="free-section-arrow">▾</span>
          </div>
          <div class="free-section-body">${sec.content.replace(/\n/g,'<br>')}</div>
        </div>`).join('')}
    </div>`;

  document.getElementById('quizArea').innerHTML = `
    <div style="color:#94a3b8;font-size:13px;line-height:1.9;padding:10px 0">
      자유 탐색 모드에서는 왼쪽 패널에서<br>이론 및 프로토콜을 자유롭게 열람할 수 있습니다.<br><br>
      <button onclick="startGame('practice')" style="background:var(--green);color:#0f172a;border:none;padding:10px 20px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit">
        연습 모드로 전환 →
      </button>
    </div>`;

  document.getElementById('stepPhase').textContent = '자유 탐색 모드';
  document.getElementById('stepName').textContent  = 'ELISA 이론 & 프로토콜 열람';
  document.getElementById('actionText').textContent = '왼쪽 패널에서 항목을 클릭하여 내용을 확인하세요.';
  document.getElementById('reasonText').textContent = '제한 없이 자유롭게 학습하세요.';
  document.getElementById('stepWarning').classList.add('hidden');
  document.getElementById('refContent').textContent = '';

  // 실험대 패널을 전체폭으로
  document.querySelector('.lab-panel').style.gridColumn = '1 / -1';
  document.querySelector('.info-panel').style.display = 'none';
  document.querySelector('.game-area').style.gridTemplateColumns = '1fr';
}

function toggleFreeSection(i) {
  document.getElementById('fsec' + i).classList.toggle('open');
}

// ─── 게임 종료 ───
function endGame() {
  stopTimer();

  const elapsed = Math.floor((Date.now() - startTime) / 1000);
  const m = Math.floor(elapsed / 60).toString().padStart(2,'0');
  const s = (elapsed % 60).toString().padStart(2,'0');

  // 최고 점수 저장
  const best = parseInt(localStorage.getItem('elisa_best') || 0);
  if (score > best) localStorage.setItem('elisa_best', score);
  updateHomeStats();

  // 등급 계산
  const pct = score / (STEPS.length * 50) * 100;
  let grade = 'F';
  if (pct >= 95) grade = 'S';
  else if (pct >= 85) grade = 'A';
  else if (pct >= 75) grade = 'B';
  else if (pct >= 60) grade = 'C';
  else if (pct >= 40) grade = 'D';

  document.getElementById('resultGrade').textContent = grade;
  document.getElementById('rScore').textContent  = score;
  document.getElementById('rTime').textContent   = `${m}:${s}`;
  document.getElementById('rWrong').textContent  = wrongCount;
  document.getElementById('rHint').textContent   = hintUsed;

  // 자유탐색 레이아웃 리셋
  document.querySelector('.lab-panel').style.gridColumn = '';
  document.querySelector('.info-panel').style.display   = '';
  document.querySelector('.game-area').style.gridTemplateColumns = '';

  showScreen('result');
}
