/* ===== In-page live demos ===== */
const D = {};
const h = (s) => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content; };
const esc = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
let _timers = [];
const every = (f, ms) => { const t = setInterval(f, ms); _timers.push(t); return t; };
const later = (f, ms) => { const t = setTimeout(f, ms); _timers.push(t); return t; };
const clearAll = () => { _timers.forEach(t => { clearInterval(t); clearTimeout(t); }); _timers = []; };

/* ---------- 실제로 쓰는 앱 그대로 임베드 ---------- */
const frameDemo = (k, intro, guide, note) => ({
  frame: true, intro, guide, plain: true,
  render(st) {
    st.append(h(`<div class="gv"><div class="gvbar"><span class="realtag">● 실제로 쓰는 화면</span><span class="gvnote">${note}</span><a class="gvopen" target="_blank" href="${REAL[k]}">새 창으로 열기 ↗</a></div><div class="gvf"><iframe title="${k}"></iframe></div></div>`));
    setFrame(st.querySelector('iframe'), k);
    if (window.REAL_DATA) st.querySelector('.gvopen').style.display = 'none';
  }
});
D.exam = frameDemo('exam', '시험을 앞두고 실제로 쓰고 있는 공부 앱이에요. 공부 방식별로 모드를 나눴어요.', [
  ['3과목을 한 앱에서', '파이썬 · 데이터과학 · 통계 탭으로 <em>과목을 바꿔가며</em> 같은 방식으로 공부해요.'],
  ['연습 · OX · 정리 · 내 기록', '문제 풀이, 개념 OX, 단원 정리, 기록까지 <em>공부 방식별로 모드</em>를 나눴어요.'],
  ['모의시험 15문제 · 25분', '같은 문제 없이 뽑고 <em>제출해야 채점</em>돼요. 실제 시험 조건 그대로예요.'],
  ['오늘 뭐 풀까?', '10문제씩 풀고 바로 채점. <em>틀린 문제는 다음 날 약점 연습</em>에 다시 나와요.'],
  ['약점 집중 · 오답 다시 · 단원 선택', '실전 난이도/기초 포함을 고르고, <em>그날 컨디션에 맞는 방식</em>으로 골라 풀어요.']
], '시험 준비 · 과목별 연습');
D.opic = frameDemo('opic', '영어 말하기 시험을 준비하며 매일 연습하려고 만든 앱이에요.', [
  ['D-day · 진도 · 연속 연습', '시험까지 남은 날, 진도, 연속 연습일을 맨 위에. <em>꾸준함이 한눈에</em> 보이게 했어요.'],
  ['오늘 루틴 3단계', '답변 틀 익히기 → 질문 3개 말하고 교정받기 → 고친 답변 다시 말하기. <em>하루 할 일을 순서로</em> 정했어요.'],
  ['질문 듣기 + 마이크 답변', '실전 모의고사 질문을 듣고 <em>소리 내서 답해요</em>. 단어·문장 목표 미터로 분량을 확인해요.'],
  ['AI 교정', '말한 내용을 Claude가 교정해 줘요. <em>교정 → 다시 말하기</em>가 실력을 올리는 핵심이에요.'],
  ['진도 · 연습 기록', '날짜별 진도와 기록이 쌓여 <em>다음 날 이어서</em> 할 수 있어요.']
], '음성 입력 · AI 교정은 Claude 앱 안에서 동작해요');
D.fc = frameDemo('fc', '축구 게임 패드 훈련을 매일 기록하는 실제 트래커예요. 취미도 성장을 위해 기록해요.', [
  ['날짜 스트립', '날짜를 눌러 <em>매일 빠짐없이</em> 기록해요.'],
  ['오늘 요약', '훈련 개수, 향상 · 하락, 승무패를 <em>하루 단위로</em> 바로 보여줘요.'],
  ['AI 대전 기록', '항상 최고 난이도라 난이도는 빼고 <em>상대 팀 · 스코어만</em> 기록해요.'],
  ['오늘의 훈련', '항목 2개를 골라 8개씩. <em>직전 기록과 비교</em>해서 성장을 확인해요.'],
  ['성장 · 대전 · 백업 탭', '항목별 일별 성장 그래프, 대전 기록, <em>JSON 백업</em>까지.']
], '패드 훈련 로그 · 기록은 이 브라우저에 저장돼요');
D.jobs = frameDemo('jobs', '실제로 받아본 맞춤 공고 리스트예요. 회사명은 포트폴리오용으로 가렸어요.', [
  ['변경 요약', '사이트별로 키워드를 다시 검색해 <em>새로 올라온 공고와 마감된 공고</em>를 맨 위에 정리해요.'],
  ['사이트 필터', '원티드 · 사람인 · 게임잡 · 잡코리아 등 <em>사이트별로</em> 볼 수 있어요.'],
  ['맞는 점', '공고마다 <em>내 이력서와 맞는 점</em>을 한 줄로 붙였어요.'],
  ['지원함 체크', '지원한 공고를 체크해 <em>지원 현황</em>까지 관리해요.']
], '12월 맞춤 채용공고 · 회사명 가림');

/* ---------- 업무 가이드 (실제 가이드 임베드) ---------- */
const SHIM = '<script>(function(){Element.prototype.scrollIntoView=function(o){var r=this.getBoundingClientRect();window.scrollTo({top:r.top+window.scrollY-(o&&o.block==="center"?innerHeight/2:0),behavior:(o&&o.behavior)||"auto"})};["replaceState","pushState"].forEach(function(n){var o=history[n].bind(history);history[n]=function(s,t,u){try{return o(s,t,u)}catch(e){if(typeof u==="string"&&u.indexOf("#")>-1){var h=u.slice(u.indexOf("#"));if(location.hash!==h){try{location.hash=h}catch(_){}}}}}});document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href");if(a.hasAttribute("download"))return;if(h.charAt(0)==="#"){e.preventDefault();if(h.length>1){location.hash=h;var t=document.getElementById(h.slice(1));if(t&&!a.hasAttribute("data-noscroll"))setTimeout(function(){if(location.hash===h)window.dispatchEvent(new HashChangeEvent("hashchange"))},0)}}else if(!/^(https?:|mailto:|blob:|data:)/.test(h)){e.preventDefault()}else{a.target="_blank"}},true)})();<\/script>';
const setFrame = (f, k) => { if (window.REAL_DATA && REAL_DATA[k]) { f.removeAttribute('src'); f.srcdoc = SHIM + REAL_DATA[k]; } else { fetch(REAL[k]).then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => { f.removeAttribute('src'); f.srcdoc = SHIM + t; }).catch(() => { f.removeAttribute('srcdoc'); f.src = REAL[k]; }); } };
const realUrl = k => (window.REAL_DATA && REAL_DATA[k]) ? (REAL_DATA['_' + k] || (REAL_DATA['_' + k] = URL.createObjectURL(new Blob([REAL_DATA[k]], { type: 'text/html' })))) : REAL[k];
D.guide = {
  frame: true, plain: true,
  intro: '실제로 작업자에게 배포한 가이드입니다. 읽는 사람이 어떤 순서로 이해하게 되는지 따라가 보세요.',
  guide: [
    ['가이드 전환', '지식 QA 가이드와 음성·오디오 가이드, <em>두 프로젝트의 실제 가이드</em>를 바꿔가며 볼 수 있어요.'],
    ['시작 전 안내 → 동의해야 열림', '지식 QA 가이드 첫 화면에서 <em>소통 채널·계약·로그 모니터링</em>을 확인하고 동의해야 가이드가 열려요.'],
    ['판단 기준 3가지 + 실제 예시', '의미 정확성·카테고리·비식별화로 기준을 줄이고, <em>실제 QA를 3단 구조로 쪼개</em> 비약 지점을 보여줘요.'],
    ['퀴즈 · 툴 사용법 · FAQ', '아래로 내려가면 <em>4문제 퀴즈</em>, 툴 7단계 사용법, 자주 묻는 질문까지 이어져요.']
  ],
  render(st) {
    st.append(h(`<div class="gv"><div class="gvbar"><button class="gvb on" data-k="knowledge">📗 지식 QA 검수 가이드</button><button class="gvb" data-k="speech">🎧 음성·오디오 검수 가이드</button><a class="gvopen" target="_blank">새 창으로 열기 ↗</a></div>
      <div class="gvf"><iframe id="gvI" title="작업 가이드"></iframe></div></div>`));
    const I = st.querySelector('#gvI'), op = st.querySelector('.gvopen');
    const load = k => { setFrame(I, k); op.href = REAL[k]; op.style.display = window.REAL_DATA ? 'none' : ''; st.querySelectorAll('.gvb').forEach(b => b.classList.toggle('on', b.dataset.k === k)); };
    st.querySelectorAll('.gvb').forEach(b => b.onclick = () => load(b.dataset.k)); load('knowledge');
  }
};

/* ---------- 작업 파이프라인 ---------- */
D.pipeline = {
  intro: '실제 현장에서 쓴 타임라인 뷰어예요. 음성·JSON 파일이 있어야 구간이 보여서, 샘플 데이터로 작동 과정을 보여주는 예시도 함께 넣었어요.',
  guide: [
    ['작업자 ID로 시작', '이름을 입력해야 작업이 시작되고, <em>저장 파일 로그에 누가 작업했는지</em> 기록돼요.'],
    ['단계별 파이프라인', '입력 → 작업 → 검증 → 출력. 엑셀이 아니라 <em>단계마다 로그가 쌓이는 구조</em>예요.'],
    ['형식 · 규칙 자동 검증', '필드 누락은 <em>형식 오류</em>로, 1.6배속 이상 + 수정 3건 이상은 <em>재검수 요청</em>으로, 체크섬 불일치는 <em>변조</em>로 잡아요.'],
    ['작업자별 리포트', '검증 결과는 <em>작업자별 품질 리포트</em>로 정리돼 재검수 대상이 바로 보여요.'],
    ['실제 검수 툴', '현장에서 쓴 <em>타임라인 뷰어</em>예요. 작업자 이름 입력, 배속 경고, 변경·신규·위반 집계를 직접 확인할 수 있어요.']
  ],
  render(st) {
    const F = [['char-0001', 'W01', 1.0, 1, 1, 1], ['char-0002', 'W02', 1.7, 4, 1, 1], ['char-0003', 'W01', 1.0, 0, 0, 1], ['char-0004', 'W03', 1.2, 2, 1, 0], ['char-0005', 'W03', 1.0, 1, 1, 1], ['char-0006', 'W02', 1.0, 2, 1, 1]];
    st.append(h(`<style>.pl .stg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.pl .sg{border:1.5px solid var(--line);border-radius:14px;padding:14px;background:#fff;transition:.3s}.pl .sg small{font:800 10px Archivo;letter-spacing:.14em;color:var(--mut)}.pl .sg b{display:block;font-size:14.5px;margin-top:6px}.pl .sg p{font-size:12px;color:var(--mut);margin-top:4px}
      .pl .sg.run{border-color:var(--coral);background:var(--tint)}.pl .sg.done{border-color:#13a463;background:#f1fbf5}.pl .sg.done small{color:#13a463}
      .pl input{border:1px solid var(--line);border-radius:10px;padding:11px 14px;font:600 14px Pretendard;width:200px}.pl .lg{font:12.5px/1.8 ui-monospace,monospace;background:#111;color:#cfd;border-radius:12px;padding:14px;height:190px;overflow:auto}.pl .lg .w{color:#ffcf66}.pl .lg .e{color:#ff8a80}.pl .lg .o{color:#7ee2a8}
      .pl table{width:100%;border-collapse:collapse;font-size:13px}.pl td,.pl th{padding:8px;border-bottom:1px solid var(--line);text-align:left}.pl th{font-size:11.5px;color:var(--mut)}.pl .fl{font-size:11px;font-weight:800;padding:3px 8px;border-radius:99px;margin-right:4px;display:inline-block}.pl .fa{background:#ffe3df;color:#c0291c}.pl .fb{background:#fff0d6;color:#a66400}.pl .fc{background:#e6efff;color:#2448b3}.pl .fok{color:#13a463;font-weight:800;font-size:12px}
      .pl .rep{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.pl .rp{border:1px solid var(--line);border-radius:14px;padding:14px}.pl .rp b{font:900 22px Archivo}.pl .rp.warn{border-color:var(--coral);background:var(--tint)}
      .pl .tabs3{display:flex;gap:6px;margin-bottom:16px}.pl .t3{border:0;padding:10px 16px;border-radius:99px;font:700 13.5px Pretendard;background:var(--soft);cursor:pointer}.pl .t3.on{background:var(--ink);color:#fff}.pl .toolf{height:640px;border-radius:14px;overflow:hidden;border:1px solid var(--line)}.pl .toolf iframe{width:100%;height:100%;border:0}</style>
      <div class="app pl"><div class="tabs3"><button class="t3" data-v="tool" data-g="5">실제 검수 툴</button><button class="t3" data-v="sim">작동 예시 (샘플 데이터)</button></div>
      <div id="plSim"><h3>작업 파이프라인</h3><p class="sub">시연용 샘플 6건 · 실제 작업 흐름을 축소해 재현했어요</p>
      <div class="box row" data-g="1"><b>작업자 ID</b><input id="plId" placeholder="예) worker_03"><button class="btn2 c" id="plGo" disabled>▶ 파이프라인 실행</button><small style="color:var(--mut)">ID를 입력해야 시작돼요</small></div>
      <div class="box" data-g="2"><div class="stg">${[['INPUT', 'JSON + 오디오', '폴더 자동 매칭'], ['WORK', '검수 작업', '작업 로그 기록'], ['VALIDATE', '형식 · 규칙 검증', '스키마 · 배속 · 체크섬'], ['OUTPUT', '납품 + 리포트', '작업자별 품질']].map((x, k) => `<div class="sg" id="plS${k}"><small>${x[0]}</small><b>${x[1]}</b><p>${x[2]}</p></div>`).join('')}</div>
        <div class="lg" id="plL" style="margin-top:12px">$ 대기 중…</div></div>
      <div class="box" data-g="3"><b style="display:block;margin-bottom:8px">검증 결과</b><table id="plT"><tr><td style="color:var(--mut)">실행하면 결과가 표시돼요</td></tr></table></div>
      <div class="box" data-g="4"><b style="display:block;margin-bottom:10px">작업자별 품질 리포트</b><div class="rep" id="plR"><p style="color:var(--mut);font-size:13px">실행하면 생성돼요</p></div></div></div>
      <div id="plTool" style="display:none"><div class="toolf"><iframe title="실제 검수 툴"></iframe></div><p style="font-size:12.5px;color:var(--mut);margin-top:10px">실제 현장에서 쓴 타임라인 뷰어 v2.0.1 · 작업자 이름을 입력하면 시작돼요. 실제 음성/JSON 파일이 있어야 구간이 표시돼요.</p></div></div>`));
    const $ = s => st.querySelector(s);
    st.querySelectorAll('.t3').forEach(b => b.onclick = () => { st.querySelectorAll('.t3').forEach(x => x.classList.toggle('on', x === b)); const t = b.dataset.v === 'tool'; $('#plSim').style.display = t ? 'none' : ''; $('#plTool').style.display = t ? '' : 'none'; const fr = $('#plTool iframe'); if (t && !fr.dataset.ok) { setFrame(fr, 'tool'); fr.dataset.ok = 1; } });
    st.querySelector('.t3[data-v=tool]').click();
    $('#plId').oninput = e => $('#plGo').disabled = !e.target.value.trim();
    const L = (m, c = '') => { const el = $('#plL'); if (el.textContent.startsWith('$ 대기')) el.innerHTML = ''; el.innerHTML += `<div class="${c}">${m}</div>`; el.scrollTop = 1e6; };
    const S = (k, c) => { $('#plS' + k).className = 'sg ' + c; };
    $('#plGo').onclick = () => {
      const id = $('#plId').value.trim(); $('#plGo').disabled = true; $('#plL').innerHTML = ''; [0, 1, 2, 3].forEach(k => S(k, ''));
      const steps = [
        () => { S(0, 'run'); L(`[session] worker_id=${id} 세션 시작 · 로그 파일 생성`); },
        () => { L(`[input] 폴더 스캔: ${F.length}개 JSON ↔ ${F.length}개 wav 자동 매칭 완료`, 'o'); S(0, 'done'); S(1, 'run'); },
        () => { F.forEach(f => L(`[work] ${f[0]} · 담당 ${f[1]} · 배속 ${f[2]}x · 수정 ${f[3]}건 · 기록됨`)); },
        () => { S(1, 'done'); S(2, 'run'); L('[validate] JSON 스키마 · 필드 검사…'); },
        () => { F.forEach(f => { if (!f[4]) L(`[validate] ✗ ${f[0]} 필수 필드 'speaker' 누락 → 형식 오류`, 'e'); if (f[2] >= 1.6 && f[3] >= 3) L(`[rule] ⚠ ${f[0]} ${f[2]}x 청취 후 수정 ${f[3]}건 → 전수 재검수 요청`, 'w'); if (!f[5]) L(`[checksum] ✗ ${f[0]} 원본 체크섬 불일치 → 변조 의심`, 'e'); }); },
        () => { S(2, 'done'); S(3, 'run'); L('[output] 정상 건 납품 JSON 생성 · 작업자별 리포트 작성'); table(); },
        () => { S(3, 'done'); L(`[done] 파이프라인 완료 · 모든 단계 로그 저장됨 (${id})`, 'o'); report(); $('#plGo').disabled = false; $('#plGo').textContent = '↻ 다시 실행'; }
      ];
      steps.forEach((f, k) => later(f, 450 + k * 650));
    };
    const flags = f => { const r = []; if (!f[4]) r.push('<span class="fl fa">형식 오류</span>'); if (f[2] >= 1.6 && f[3] >= 3) r.push('<span class="fl fb">재검수 요청</span>'); if (!f[5]) r.push('<span class="fl fc">변조 의심</span>'); return r; };
    const table = () => $('#plT').innerHTML = `<tr><th>파일</th><th>작업자</th><th>배속</th><th>수정</th><th>판정</th></tr>` + F.map(f => `<tr><td>${f[0]}</td><td>${f[1]}</td><td>${f[2]}x</td><td>${f[3]}</td><td>${flags(f).join('') || '<span class="fok">정상 · 납품</span>'}</td></tr>`).join('');
    const report = () => { const W = {}; F.forEach(f => { W[f[1]] = W[f[1]] || [0, 0]; W[f[1]][0]++; if (flags(f).length) W[f[1]][1]++; }); $('#plR').innerHTML = Object.entries(W).map(([w, v]) => `<div class="rp ${v[1] ? 'warn' : ''}"><small>${w}</small><br><b>${v[0] - v[1]}/${v[0]}</b><p style="font-size:12px;color:var(--mut)">${v[1] ? `⚠ 이상 ${v[1]}건 · 재검수 대상` : '전 건 정상'}</p></div>`).join(''); };
  }
};

/* ---------- 채용공고 guide 는 위 D.jobs 사용 ---------- */

/* ---------- mount inline ---------- */
function mount(id, stg, g) {
  const d = D[id]; if (!d || !stg) return;
  stg.innerHTML = ''; stg.classList.toggle('frame', !!d.frame); d.render(stg);
  g.innerHTML = `<h5>PLANNING NOTES</h5><p class="gi">${d.intro}</p>` + d.guide.map((x, i) => `<div class="gitem" data-n="${i + 1}"><small>${String(i + 1).padStart(2, '0')}</small><b>${x[0]}</b><p>${x[1]}</p></div>`).join('');
  if (d.plain) { g.querySelectorAll('.gitem').forEach(x => x.classList.add('plain')); return; }
  g.querySelectorAll('.gitem').forEach(el => el.onclick = () => {
    g.querySelectorAll('.gitem').forEach(x => x.classList.toggle('on', x === el));
    stg.querySelectorAll('.hl').forEach(x => x.classList.remove('hl'));
    let t = stg.querySelector(`[data-g="${el.dataset.n}"]`); if (t && t.classList.contains('ghost')) t = stg.querySelector('[data-g="2"]');
    if (t) { if (t.offsetParent === null) { const b = stg.querySelector('[data-v="tool"]'); if (b && el.dataset.n === '5') b.click(); } t.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); void t.offsetWidth; t.classList.add('hl'); if (el.dataset.n === '5') { const b = stg.querySelector('[data-v="tool"]'); b && b.click(); } }
  });
}
