const SHOTNAME = { guide:'지식 QA 검수 가이드', pipeline:'타임라인 뷰어 v2.0.1', exam:'파이썬 연습 트래커', opic:'오픽 IH 30일 챌린지', fc:'패드 훈련 로그', jobs:'12월 맞춤 채용공고' };
const CODE = { guide:'Work<br>guide', pipeline:'Data<br>pipeline', exam:'Exam<br>prep', opic:'OPIc<br>30 days', fc:'Training<br>log', jobs:'Job<br>radar' };
const $ = s => document.querySelector(s);
const shot = id => (typeof SHOTS !== 'undefined' ? SHOTS[id] : `img/shots/${id}.webp`);
const num = i => String(i + 1).padStart(2, '0');

$('#tabs').innerHTML = Object.keys(GROUPS).map(g => `<div class="slab lbl">${g}</div>` +
  P.map((p, i) => p.grp === g ? `<a class="tab" data-go="${p.id}"><span class="no">${num(i)}</span><span class="nm">${p.name}</span></a>` : '').join('')).join('');
$('#cards').innerHTML = P.map((p, i) => `<div class="pc" data-go="${p.id}"><div class="im"><img src="${shot(p.id)}" alt="${p.name}" loading="lazy"></div>
  <div class="meta"><span class="lbl">${num(i)}</span><span class="lbl">${p.grp}</span></div><b>${p.name}</b><p>${p.one}</p></div>`).join('');

function proj(i) {
  const p = P[i], pv = P[(i + P.length - 1) % P.length], nx = P[(i + 1) % P.length];
  const ft = f => Array.isArray(f) ? `<b>${f[0]}</b><p>${f[1]}</p>` : `<b>${f}</b>`;
  const plain = D[p.id] && D[p.id].plain;
  return `
  <div class="ph2">
    <div class="top"><span class="lbl">${num(i)} / ${String(P.length).padStart(2, '0')} — ${p.area}</span><span class="lbl">${p.chips.length} tools</span></div>
    <div class="code disp">${CODE[p.id]}<b>.</b></div>
    <div class="grid">
      <div><h1>${p.title.replace('\n', '<br>')}</h1><p class="one">${p.one}</p>
        <div class="chips">${p.chips.map(c => `<span>${c}</span>`).join('')}</div>
        <a class="cta" data-to="live">Try the real screen ↓</a></div>
      <ol><span class="lbl">기획 의도</span>${p.intents.map((t, k) => `<li><em>0${k + 1}</em>${t}</li>`).join('')}</ol>
    </div>
  </div>
  <div class="blk"><div class="lab"><span class="lbl">01</span><b>Why</b><span>왜 만들었나</span></div><div><h4>${p.why[0]}</h4><p class="t">${p.why[1]}</p></div></div>
  <div class="live" id="live">
    <div class="livehead"><div><span class="lbl">02</span><b>Live</b></div><p>${plain ? '실제로 쓰는 화면 그대로예요. 직접 눌러보세요.' : '오른쪽 번호를 누르면 화면에서 해당 부분이 강조돼요.'}</p></div>
    <div class="livegrid"><div class="stage" id="stage"></div><aside class="guide" id="notes"></aside></div>
  </div>
  <div class="details-h"><span class="lbl">Details</span><b>무엇을 기획하고, 어떻게 만들었나</b></div>
  <div class="blk"><div class="lab"><span class="lbl">03</span><b>Features</b><span>기획해서 넣은 기능</span></div><div class="feats2">${p.feats.map((f, k) => `<div><em>${String(k + 1).padStart(2, '0')}</em>${ft(f)}</div>`).join('')}</div></div>
  <div class="blk"><div class="lab"><span class="lbl">04</span><b>Think</b><span>고민한 것과 결정</span></div><div class="qa">${p.qa.map(q => `<div><span class="q">${q[0]}</span><span class="ar">→</span><span class="a">${q[1]}</span></div>`).join('')}</div></div>
  <div class="blk"><div class="lab"><span class="lbl">05</span><b>Structure</b><span>어떻게 동작하나</span></div><div class="arch">${p.arch.map(a => `<div class="nd"><small>${a[0]}</small><b>${a[1]}</b><p>${a[2]}</p></div>`).join('<i>→</i>')}</div></div>
  <div class="blk"><div class="lab"><span class="lbl">06</span><b>Iterate</b><span>써보고 고친 기록</span></div><div class="iter">${p.iter.map(t => `<div><small>${t[0]}</small><p>${t[1]}</p></div>`).join('')}</div></div>
  <div class="blk"><div class="lab"><span class="lbl">07</span><b>Now</b><span>지금 이렇게 써요</span></div><div class="now"><small>In my life</small>${p.now}</div></div>
  <div class="pn"><a data-go="${pv.id}"><span class="lbl">← Prev</span>${pv.name}</a><a data-go="${nx.id}"><span class="lbl">Next →</span>${nx.name}</a></div>`;
}
function go(id) {
  const i = P.findIndex(p => p.id === id);
  clearAll();
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t.dataset.go === (i < 0 ? 'home' : id)));
  $('#v-home').classList.toggle('on', i < 0); $('#v-proj').classList.toggle('on', i >= 0);
  if (i >= 0) { $('#v-proj').innerHTML = proj(i); mount(id, $('#stage'), $('#notes')); document.body.classList.add('mini'); bind($('#v-proj')); }
  else { $('#v-proj').innerHTML = ''; document.body.classList.remove('mini'); }
  window.scrollTo({ top: 0 }); try { history.replaceState(null, '', '#' + (i < 0 ? 'home' : id)); } catch (e) {}
}
function bind(root) {
  root.querySelectorAll('[data-go]').forEach(e => e.onclick = () => go(e.dataset.go));
  root.querySelectorAll('[data-to]').forEach(e => e.onclick = () => document.getElementById(e.dataset.to).scrollIntoView({ behavior: 'smooth' }));
}
bind(document);
document.querySelectorAll('[data-scroll]').forEach(e => e.onclick = () => document.getElementById(e.dataset.scroll).scrollIntoView({ behavior: 'smooth' }));
$('#toggle').onclick = e => { e.stopPropagation(); document.body.classList.toggle('mini'); };

// custom cursor
(() => {
  const c = $('.cur'), r = $('.ring'); if (!c || !matchMedia('(hover:hover) and (pointer:fine)').matches) { document.body.classList.remove('cc'); return; }
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; c.style.left = x + 'px'; c.style.top = y + 'px'; c.classList.remove('hide'); r.classList.remove('hide'); });
  document.addEventListener('mouseleave', () => { c.classList.add('hide'); r.classList.add('hide'); });
  addEventListener('blur', () => { c.classList.add('hide'); r.classList.add('hide'); });
  document.addEventListener('mouseover', e => {
    const t = e.target; if (t.tagName === 'IFRAME') { c.classList.add('hide'); r.classList.add('hide'); return; }
    r.classList.toggle('on', !!t.closest('a,button,[data-go],[data-to],[data-scroll],.gitem:not(.plain),.gvb,.t3,label'));
  });
  (function loop() { rx += (x - rx) * .18; ry += (y - ry) * .18; r.style.left = rx + 'px'; r.style.top = ry + 'px'; requestAnimationFrame(loop); })();
})();
go(location.hash.slice(1) || 'home');
